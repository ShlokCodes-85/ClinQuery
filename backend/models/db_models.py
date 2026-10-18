import uuid
from sqlalchemy import Column, String, ForeignKey, DateTime, Boolean, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from db.database import Base

class Patient(Base):
    __tablename__ = "patients"

    patient_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String, unique=True, nullable=False, index=True)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    reports = relationship("Report", back_populates="patient", cascade="all, delete-orphan")


class Report(Base):
    __tablename__ = "reports"

    report_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.patient_id", ondelete="CASCADE"), nullable=False)
    filename = Column(String, nullable=False)
    original_file_path = Column(String, nullable=False)
    file_type = Column(String, nullable=False) # e.g. "PDF", "PNG", etc.
    extracted_text = Column(Text, nullable=True)
    upload_timestamp = Column(DateTime(timezone=True), server_default=func.now())
    language = Column(String, nullable=False, default="en") # en, es, fr, etc.
    processing_stage = Column(String, nullable=False, default="uploading_report")

    patient = relationship("Patient", back_populates="reports")
    shared_links = relationship("SharedLink", back_populates="report", cascade="all, delete-orphan")


class SharedLink(Base):
    __tablename__ = "shared_links"

    share_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    report_id = Column(UUID(as_uuid=True), ForeignKey("reports.report_id", ondelete="CASCADE"), nullable=False)
    token = Column(String, unique=True, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    expires_at = Column(DateTime(timezone=True), nullable=False)
    is_revoked = Column(Boolean, default=False, nullable=False)

    report = relationship("Report", back_populates="shared_links")
    access_logs = relationship("ShareAccessLog", back_populates="shared_link", cascade="all, delete-orphan")


class ShareAccessLog(Base):
    __tablename__ = "share_access_logs"

    log_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    share_id = Column(UUID(as_uuid=True), ForeignKey("shared_links.share_id", ondelete="CASCADE"), nullable=False)
    accessed_at = Column(DateTime(timezone=True), server_default=func.now())
    ip_address = Column(String, nullable=True)

    shared_link = relationship("SharedLink", back_populates="access_logs")
