import os
import cv2
import numpy as np
import pytesseract
import pypdfium2 as pdfium

def extract_text(file_path: str) -> dict:
    """
    Extract text from an image or PDF file using Tesseract OCR.
    
    Args:
        file_path (str): Absolute path to the file.
        
    Returns:
        dict: {"ocr_text": str}
    """
    ext = file_path.rsplit('.', 1)[-1].lower()
    
    text = ""
    try:
        if ext == 'pdf':
            pdf = pdfium.PdfDocument(file_path)
            if len(pdf) == 0:
                raise ValueError("PDF document has no pages.")
            page = pdf[0]
            bitmap = page.render(scale=2)
            pil_image = bitmap.to_pil()
            open_cv_image = np.array(pil_image)
            img = cv2.cvtColor(open_cv_image, cv2.COLOR_RGB2BGR)
            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
            text = pytesseract.image_to_string(gray)
        elif ext in ['jpg', 'jpeg', 'png']:
            img = cv2.imread(file_path)
            if img is None:
                raise ValueError("Failed to read image file.")
            gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
            text = pytesseract.image_to_string(gray)
        else:
            raise ValueError(f"Unsupported file format: {ext}")
    except Exception as e:
        print(f"OCR Error: {e}")
        return {"error": "Unable to extract text from document"}
        
    return {"ocr_text": text.strip()}

