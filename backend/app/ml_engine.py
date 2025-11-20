import random

def predict_crop_yield(region: str, acres: float, soil_data: dict):
    # Mock ML Model Logic
    # In a real app, this would load a .pkl model
    base_yield_per_acre = {
        "Wheat": 1200,
        "Rice": 1500,
        "Maize": 1800,
        "Ragi": 900
    }
    
    # Simple heuristic
    crop = "Rice" if "Karnataka" in region else "Wheat"
    estimated = base_yield_per_acre.get(crop, 1000) * acres
    
    return {
        "top_crops": [
            {"crop": "Rice", "yield": f"{estimated} kg", "confidence": 0.92},
            {"crop": "Ragi", "yield": f"{estimated * 0.6} kg", "confidence": 0.85},
            {"crop": "Sugarcane", "yield": f"{estimated * 2.5} kg", "confidence": 0.78}
        ]
    }

def recommend_crop(region: str, soil_data: dict):
    # Mock Random Forest Logic
    # Decision based on N-P-K and pH
    ph = soil_data.get("ph", 7.0)
    
    if region == "Karnataka":
        if ph < 6.0:
            return {"crop": "Tea", "reason": "Acidic soil suitable for plantation crops", "yield_range": "800-1000 kg/acre"}
        elif ph > 7.5:
            return {"crop": "Cotton", "reason": "Alkaline soil tolerance", "yield_range": "500-700 kg/acre"}
        else:
            return {"crop": "Ragi", "reason": "Perfect pH balance for millets", "yield_range": "900-1200 kg/acre"}
            
    return {"crop": "Wheat", "reason": "Standard recommendation for region", "yield_range": "1200-1500 kg/acre"}

def get_fertilizers(soil_data: dict):
    recommendations = []
    
    if soil_data.get("nitrogen", 0) < 150:
        recommendations.append({
            "name": "Neem Cake",
            "quantity": "200 kg/acre",
            "schedule": "Apply during soil preparation"
        })
        
    if soil_data.get("phosphorus", 0) < 50:
        recommendations.append({
            "name": "Rock Phosphate",
            "quantity": "100 kg/acre",
            "schedule": "Apply 2 weeks after sowing"
        })
        
    if soil_data.get("potassium", 0) < 200:
        recommendations.append({
            "name": "Wood Ash",
            "quantity": "50 kg/acre",
            "schedule": "Apply during flowering stage"
        })
        
    if not recommendations:
        recommendations.append({
            "name": "General Organic Compost",
            "quantity": "500 kg/acre",
            "schedule": "Apply annually"
        })
        
    return recommendations
