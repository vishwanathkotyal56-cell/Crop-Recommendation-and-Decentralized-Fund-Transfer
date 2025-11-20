from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
import shutil
import os
from app.ml_engine import predict_crop_yield, recommend_crop, get_fertilizers
from app.gig_engine import generate_micro_gigs
from app.services import process_file
from pydantic import BaseModel

app = FastAPI(title="OrganicCropAdvisor API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictionResponse(BaseModel):
    yield_prediction: dict
    recommended_crop: dict
    fertilizers: list
    micro_gigs: list

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/predict", response_model=PredictionResponse)
async def predict(
    region: str = Form(...),
    acres: float = Form(...),
    file: UploadFile = File(...)
):
    # 1. Save and Process File
    upload_dir = "uploads"
    os.makedirs(upload_dir, exist_ok=True)
    file_path = os.path.join(upload_dir, file.filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # 2. Extract features (OCR or Image Analysis)
    features = process_file(file_path, file.content_type)
    
    # 3. ML Predictions
    # Mocking soil data based on region if not fully extracted
    soil_data = features.get("soil_data", {"nitrogen": 140, "phosphorus": 40, "potassium": 180, "ph": 6.5})
    
    yield_pred = predict_crop_yield(region, acres, soil_data)
    rec_crop = recommend_crop(region, soil_data)
    fertilizers = get_fertilizers(soil_data)
    
    # 4. Generate Gigs
    gigs = generate_micro_gigs(rec_crop["crop"], acres)
    
    return {
        "yield_prediction": yield_pred,
        "recommended_crop": rec_crop,
        "fertilizers": fertilizers,
        "micro_gigs": gigs
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
