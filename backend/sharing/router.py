import os
import uuid
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.responses import FileResponse
from pydantic import BaseModel
from sqlalchemy.orm import Session

from db.database import get_db
from models.db_models import Patient, Report, SharedLink, ShareAccessLog
from auth.utils import get_current_patient
from sharing.utils import create_share_token, decode_share_token

router = APIRouter(tags=["sharing"])

class ShareRequest(BaseModel):
    expires_in_hours: int = 24

@router.post("/reports/{report_id}/share", status_code=status.HTTP_201_CREATED)
def share_report(
    report_id: uuid.UUID,
    request_data: ShareRequest,
    current_patient: Patient = Depends(get_current_patient),
    db: Session = Depends(get_db)
):
    # Verify ownership of report
    report = db.query(Report).filter(Report.report_id == report_id, Report.patient_id == current_patient.patient_id).first()
    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Report not found or access denied"
        )

    # Generate JWT share token
    token = create_share_token(report_id, current_patient.patient_id, request_data.expires_in_hours)
    
    # Calculate expiration datetime
    payload = decode_share_token(token)
    expires_at = datetime.fromtimestamp(payload["exp"], tz=timezone.utc)

    # Store shared link in database
    shared_link = SharedLink(
        report_id=report_id,
        token=token,
        expires_at=expires_at,
        is_revoked=False
    )
    db.add(shared_link)
    db.commit()
    db.refresh(shared_link)

    # Return public URL format
    public_url = f"/shared/{token}"
    return {
        "share_id": str(shared_link.share_id),
        "public_url": public_url,
        "expires_at": expires_at.isoformat()
    }


@router.delete("/reports/{report_id}/share/{share_id}")
def revoke_share_link(
    report_id: uuid.UUID,
    share_id: uuid.UUID,
    current_patient: Patient = Depends(get_current_patient),
    db: Session = Depends(get_db)
):
    # Verify patient ownership via report check
    report = db.query(Report).filter(Report.report_id == report_id, Report.patient_id == current_patient.patient_id).first()
    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Report not found or access denied"
        )

    link = db.query(SharedLink).filter(SharedLink.share_id == share_id, SharedLink.report_id == report_id).first()
    if not link:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Share link not found"
        )

    link.is_revoked = True
    db.commit()
    return {"message": "Share link successfully revoked"}


@router.get("/shared/{token}")
def get_shared_report(
    token: str,
    request: Request,
    db: Session = Depends(get_db)
):
    # Decode token check expiry
    payload = decode_share_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Invalid, expired, or corrupted share token"
        )

    report_id = uuid.UUID(payload["report_id"])

    # Check revocation status in DB
    link = db.query(SharedLink).filter(SharedLink.token == token, SharedLink.report_id == report_id).first()
    if not link or link.is_revoked:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This share link has been revoked by the patient"
        )

    # Validate expires_at manually against DB just in case clock differs
    if link.expires_at.replace(tzinfo=timezone.utc) < datetime.now(timezone.utc):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This share link has expired"
        )

    # Fetch report metadata
    report = db.query(Report).filter(Report.report_id == report_id).first()
    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Report not found"
        )

    # Log access attempt
    ip_addr = request.client.host if request.client else None
    access_log = ShareAccessLog(
        share_id=link.share_id,
        ip_address=ip_addr
    )
    db.add(access_log)
    db.commit()

    # Serve only metadata and a secure file serving URL
    file_download_url = f"/shared/{token}/download"
    return {
        "metadata": {
            "filename": report.filename,
            "file_type": report.file_type,
            "upload_timestamp": report.upload_timestamp.isoformat(),
            "language": report.language
        },
        "file_url": file_download_url
    }


@router.get("/shared/{token}/download")
def download_shared_file(
    token: str,
    db: Session = Depends(get_db)
):
    # Validate token
    payload = decode_share_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Invalid or expired share token"
        )

    report_id = uuid.UUID(payload["report_id"])

    # Verify link revocation
    link = db.query(SharedLink).filter(SharedLink.token == token, SharedLink.report_id == report_id).first()
    if not link or link.is_revoked:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This share link has been revoked"
        )

    if link.expires_at.replace(tzinfo=timezone.utc) < datetime.now(timezone.utc):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This share link has expired"
        )

    report = db.query(Report).filter(Report.report_id == report_id).first()
    if not report or not os.path.exists(report.original_file_path):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="File not found on server"
        )

    # Secure file serving as-is
    media_type = "application/pdf" if report.file_type.upper() == "PDF" else f"image/{report.file_type.lower()}"
    return FileResponse(
        path=report.original_file_path,
        media_type=media_type,
        filename=report.filename
    )
