import uuid

def generate_micro_gigs(crop: str, acres: float):
    gigs = []
    
    # Gig 1: Soil Prep
    gigs.append({
        "id": str(uuid.uuid4()),
        "title": "Soil Preparation Verification",
        "description": f"Upload photo of ploughed land for {acres} acres.",
        "verification_rule": "image_upload",
        "reward": 500
    })
    
    # Gig 2: Sowing
    gigs.append({
        "id": str(uuid.uuid4()),
        "title": f"Sowing {crop} Seeds",
        "description": "Upload photo of seed packets and sowing process.",
        "verification_rule": "image_upload",
        "reward": 300
    })
    
    # Gig 3: Monitoring
    gigs.append({
        "id": str(uuid.uuid4()),
        "title": "Weekly Crop Health Check",
        "description": "Measure plant height and upload photo.",
        "verification_rule": "value_input_and_image",
        "reward": 150
    })
    
    return gigs
