import cv2
import pypdfium2 as pdfium
from PIL import Image
import numpy as np

def detect_qr(file_path: str) -> dict:
    """
    Detect QR code in an image or PDF.
    
    Args:
        file_path (str): Path to the file.
        
    Returns:
        dict: {"qr_found": bool, "qr_data": str} (qr_data is optional)
    """
    ext = file_path.rsplit('.', 1)[-1].lower()
    
    qr_detector = cv2.QRCodeDetector()
    try:
        if ext == 'pdf':
            pdf = pdfium.PdfDocument(file_path)
            for page in pdf:
                bitmap = page.render(scale=2)
                pil_image = bitmap.to_pil()
                open_cv_image = np.array(pil_image)
                open_cv_image = cv2.cvtColor(open_cv_image, cv2.COLOR_RGB2BGR)
                data, bbox, _ = qr_detector.detectAndDecode(open_cv_image)
                if data:
                    return {"qr_found": True, "qr_data": data}
        elif ext in ['jpg', 'jpeg', 'png']:
            img = cv2.imread(file_path)
            if img is not None:
                data, bbox, _ = qr_detector.detectAndDecode(img)
                if data:
                    return {"qr_found": True, "qr_data": data}
    except Exception as e:
        print(f"QR Detection Error: {e}")
        
    return {"qr_found": False}
