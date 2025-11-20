try:
    import pytesseract
except ImportError:
    pytesseract = None

from PIL import Image
import io
# import tensorflow as tf # Commented out to avoid massive install for simple demo logic, but structure is here
import numpy as np

def process_file(file_path: str, content_type: str):
    """
    Process uploaded file.
    If Image: Extract features (simulated).
    If PDF: Perform OCR.
    """
    results = {"soil_data": {"nitrogen": 140, "phosphorus": 40, "potassium": 180, "ph": 6.5}}
    
    try:
        if "pdf" in content_type:
            # OCR Logic for PDF
            if pytesseract:
                try:
                    # Real OCR logic would go here (requires pdf2image usually)
                    results["text_content"] = "Mock PDF Content (OCR available)"
                except Exception:
                    results["text_content"] = "Mock PDF Content (OCR failed)"
            else:
                results["text_content"] = "Mock PDF Content (Tesseract not installed)"
            
        elif "image" in content_type:
            # Image Analysis
            img = Image.open(file_path)
            # MobileNetV2 prediction would go here
            results["image_features"] = "Detected: Loamy Soil, Dark Color"
            
    except Exception as e:
        print(f"Error processing file: {e}")
        
    return results
