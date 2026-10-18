import os
import uuid
import shutil
from typing import List
from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, BackgroundTasks, status
from sqlalchemy.orm import Session

from db.database import get_db
from models.db_models import Patient, Report
from auth.utils import get_current_patient
from config import settings
from reports.processor import process_file_text
from reports.embeddings import chroma_manager

router = APIRouter(prefix="/reports", tags=["reports"])

def run_extraction_and_embedding(report_id: uuid.UUID, patient_id: uuid.UUID, file_path: str, file_type: str, db_session_factory):
    # Retrieve DB session
    db = db_session_factory()
    try:
        # Step 2: extracting_text
        report = db.query(Report).filter(Report.report_id == report_id).first()
        if not report:
            return
        report.processing_stage = "extracting_text"
        db.commit()

        # Extract text
        extracted_text = process_file_text(file_path, file_type)
        
        # Save raw text
        report.extracted_text = extracted_text
        # Step 3: understanding_report
        report.processing_stage = "understanding_report"
        db.commit()

        # Step 4: generating_embeddings
        report.processing_stage = "generating_embeddings"
        db.commit()

        # Generate & save embeddings in ChromaDB
        chroma_manager.add_report_text(report_id, patient_id, extracted_text)

        # Step 5: analysis_ready
        report.processing_stage = "analysis_ready"
        db.commit()
    except Exception as e:
        report = db.query(Report).filter(Report.report_id == report_id).first()
        if report:
            report.processing_stage = "failed"
            db.commit()
        print(f"Error processing report {report_id}: {str(e)}")
    finally:
        db.close()


@router.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_report(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    language: str = Form("en"),
    current_patient: Patient = Depends(get_current_patient),
    db: Session = Depends(get_db)
):
    # Validate file extension
    filename = file.filename
    ext = filename.split(".")[-1].upper()
    if ext not in ["PDF", "PNG", "JPG", "JPEG", "TIFF"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported file format. Supported: PDF, PNG, JPG, JPEG, TIFF"
        )

    # Generate UUIDs
    report_id = uuid.uuid4()
    patient_id = current_patient.patient_id

    # Store file in filesystem
    safe_filename = f"{report_id}.{ext.lower()}"
    file_path = os.path.join(settings.FILE_STORAGE_PATH, safe_filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Create DB entry (Initial Stage: uploading_report)
    new_report = Report(
        report_id=report_id,
        patient_id=patient_id,
        filename=filename,
        original_file_path=file_path,
        file_type=ext,
        language=language,
        processing_stage="uploading_report"
    )
    db.add(new_report)
    db.commit()
    db.refresh(new_report)

    # Trigger async extraction & embedding pipeline
    from db.database import SessionLocal
    background_tasks.add_task(
        run_extraction_and_embedding,
        report_id,
        patient_id,
        file_path,
        ext,
        SessionLocal
    )

    return {
        "message": "Report uploaded and processing started",
        "report_id": str(report_id),
        "stage": "uploading_report"
    }


@router.get("", response_model=List[dict])
def list_reports(current_patient: Patient = Depends(get_current_patient), db: Session = Depends(get_db)):
    reports = db.query(Report).filter(Report.patient_id == current_patient.patient_id).order_by(Report.upload_timestamp.desc()).all()
    return [{
        "report_id": str(r.report_id),
        "filename": r.filename,
        "file_type": r.file_type,
        "upload_timestamp": r.upload_timestamp.isoformat(),
        "language": r.language,
        "processing_stage": r.processing_stage
    } for r in reports]


@router.get("/{report_id}")
def get_report_details(report_id: uuid.UUID, current_patient: Patient = Depends(get_current_patient), db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.report_id == report_id, Report.patient_id == current_patient.patient_id).first()
    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Report not found or access denied"
        )
    return {
        "report_id": str(report.report_id),
        "filename": report.filename,
        "file_type": report.file_type,
        "upload_timestamp": report.upload_timestamp.isoformat(),
        "language": report.language,
        "processing_stage": report.processing_stage,
        "extracted_text": report.extracted_text
    }


@router.get("/{report_id}/status")
def get_report_status(report_id: uuid.UUID, current_patient: Patient = Depends(get_current_patient), db: Session = Depends(get_db)):
    report = db.query(Report).filter(Report.report_id == report_id, Report.patient_id == current_patient.patient_id).first()
    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Report not found or access denied"
        )
    return {
        "report_id": str(report.report_id),
        "processing_stage": report.processing_stage
    }
