import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/clinquery"
    GEMINI_API_KEY: str
    JWT_SECRET: str = "supersecretjwtkeyforpatientauth"
    SHARE_TOKEN_SECRET: str = "supersecretjwtkeyfordoctorsharing"
    CHROMA_PATH: str = "./chroma_db"
    FILE_STORAGE_PATH: str = "./file_storage"
    
    # Absolute path of tesseract binary found on current system
    TESSERACT_CMD: str = r"C:\Users\bjain\AppData\Local\Programs\Tesseract-OCR\tesseract.exe"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

settings = Settings()

# Ensure file storage directory exists
os.makedirs(settings.FILE_STORAGE_PATH, exist_ok=True)
os.makedirs(settings.CHROMA_PATH, exist_ok=True)
