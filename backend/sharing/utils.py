from datetime import datetime, timedelta, timezone
import jwt
import uuid
from config import settings

def create_share_token(report_id: uuid.UUID, patient_id: uuid.UUID, expires_in_hours: int) -> str:
    expires_at = datetime.now(timezone.utc) + timedelta(hours=expires_in_hours)
    payload = {
        "report_id": str(report_id),
        "patient_id": str(patient_id),
        "exp": expires_at
    }
    token = jwt.encode(payload, settings.SHARE_TOKEN_SECRET, algorithm="HS256")
    return token

def decode_share_token(token: str) -> dict:
    try:
        payload = jwt.decode(token, settings.SHARE_TOKEN_SECRET, algorithms=["HS256"])
        return payload
    except jwt.PyJWTError:
        return None
