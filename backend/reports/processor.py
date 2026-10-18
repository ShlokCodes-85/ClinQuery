import os
import fitz # PyMuPDF
import pytesseract
from PIL import Image
import io
from config import settings

# Setup Tesseract CMD explicitly
if os.path.exists(settings.TESSERACT_CMD):
    pytesseract.pytesseract.tesseract_cmd = settings.TESSERACT_CMD

def extract_text_from_pdf(pdf_path: str) -> str:
    """Extracts text using PyMuPDF. If empty or image-only, falls back to OCR on rendered pages."""
    text_content = []
    doc = fitz.open(pdf_path)
    
    # Try reading digital text
    for page in doc:
        text_content.append(page.get_text())
    
    full_text = "\n".join(text_content).strip()
    if full_text:
        return full_text
        
    # Fallback to OCR on rendered pages if digital text is empty (scanned PDF)
    ocr_text_content = []
    for page_num in range(len(doc)):
        page = doc.load_page(page_num)
        pix = page.get_pixmap(dpi=150) # render page to image
        image_data = pix.tobytes("png")
        image = Image.open(io.BytesIO(image_data))
        text = pytesseract.image_to_string(image)
        ocr_text_content.append(text)
        
    return "\n".join(ocr_text_content).strip()

def extract_text_from_image(image_path: str) -> str:
    """Extracts text from an image using Tesseract OCR."""
    image = Image.open(image_path)
    return pytesseract.image_to_string(image).strip()

def process_file_text(file_path: str, file_type: str) -> str:
    """Helper to route processing based on extension."""
    ext = file_type.upper()
    if ext == "PDF":
        return extract_text_from_pdf(file_path)
    elif ext in ["PNG", "JPG", "JPEG", "TIFF"]:
        return extract_text_from_image(file_path)
    else:
        raise ValueError(f"Unsupported file type: {file_type}")
