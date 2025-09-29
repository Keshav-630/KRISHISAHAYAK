from fastapi import FastAPI, File, UploadFile, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional
import uuid
from datetime import datetime
import os

app = FastAPI(title="FarmAssist API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class DiseasePrediction(BaseModel):
    disease: str
    confidence: float
    description: str
    treatment: List[str]
    prevention: List[str]

class CropRecommendationRequest(BaseModel):
    soil_type: str
    ph_level: float
    climate: str
    region: str
    season: str

class CropRecommendation(BaseModel):
    crop: str
    suitability: str
    yield_potential: str
    market_demand: str
    tips: List[str]

class SoilTestBooking(BaseModel):
    name: str
    email: str
    phone: str
    address: str
    farm_size: str
    preferred_date: str

class ChatMessage(BaseModel):
    message: str
    session_id: str

class ChatResponse(BaseModel):
    response: str
    session_id: str

# Mock data for demonstration
MOCK_DISEASES = {
    "Tomato Blight": {
        "description": "Early blight is a common fungal disease that affects tomatoes.",
        "treatment": [
            "Remove infected leaves immediately",
            "Apply copper-based fungicide",
            "Improve air circulation",
            "Avoid overhead watering"
        ],
        "prevention": [
            "Rotate crops annually",
            "Use disease-resistant varieties",
            "Keep foliage dry",
            "Proper spacing between plants"
        ]
    },
    "Powdery Mildew": {
        "description": "White powdery spots on leaves and stems.",
        "treatment": [
            "Apply sulfur-based fungicide",
            "Use baking soda solution",
            "Remove severely infected leaves"
        ],
        "prevention": [
            "Ensure good air circulation",
            "Avoid overhead watering",
            "Plant resistant varieties"
        ]
    }
}

MOCK_CROP_RECOMMENDATIONS = {
    "sandy_soil": ["Carrot", "Radish", "Potato"],
    "clay_soil": ["Cabbage", "Broccoli", "Cauliflower"],
    "loamy_soil": ["Tomato", "Corn", "Beans"]
}

# Routes
@app.get("/")
async def root():
    return {"message": "FarmAssist API", "version": "1.0.0"}

@app.post("/api/disease-detection", response_model=DiseasePrediction)
async def detect_disease(file: UploadFile = File(...)):
    """
    Analyze plant image for disease detection
    """
    # In production, you would use a trained ML model here
    # For demo, we'll return mock data
    
    # Validate file type
    if not file.content_type.startswith('image/'):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    # Simulate processing delay
    import time
    time.sleep(2)
    
    # Mock prediction - in real app, use TensorFlow/PyTorch model
    mock_disease = "Tomato Blight"
    disease_info = MOCK_DISEASES.get(mock_disease)
    
    return DiseasePrediction(
        disease=mock_disease,
        confidence=92.5,
        description=disease_info["description"],
        treatment=disease_info["treatment"],
        prevention=disease_info["prevention"]
    )

@app.post("/api/crop-recommendation")
async def recommend_crops(request: CropRecommendationRequest):
    """
    Get crop recommendations based on soil and climate
    """
    # Mock logic - replace with actual ML model
    soil_key = request.soil_type.lower().replace(" ", "_")
    recommended_crops = MOCK_CROP_RECOMMENDATIONS.get(soil_key, ["Wheat", "Maize"])
    
    recommendations = []
    for crop in recommended_crops[:3]:
        recommendations.append(CropRecommendation(
            crop=crop,
            suitability="High",
            yield_potential="Good",
            market_demand="High",
            tips=[
                f"Plant {crop} in well-drained soil",
                "Ensure adequate sunlight",
                "Regular watering needed"
            ]
        ))
    
    return recommendations

@app.post("/api/soil-testing/book")
async def book_soil_test(booking: SoilTestBooking):
    """
    Book a soil testing service
    """
    # In production, save to database and send notifications
    booking_id = str(uuid.uuid4())[:8]
    
    return {
        "booking_id": booking_id,
        "message": "Soil test booked successfully",
        "technician_contact": "+1-555-0123",
        "estimated_date": booking.preferred_date
    }

@app.post("/api/chat", response_model=ChatResponse)
async def chat_with_bot(message: ChatMessage):
    """
    Chat with farming assistant bot
    """
    user_message = message.message.lower()
    
    # Simple rule-based responses - replace with NLP model in production
    if any(word in user_message for word in ['pest', 'insect', 'bug']):
        response = "For pest control, I recommend using neem oil spray or introducing beneficial insects like ladybugs. You can also try companion planting with marigolds."
    elif any(word in user_message for word in ['water', 'irrigation']):
        response = "Most crops need about 1 inch of water per week. Water deeply but infrequently to encourage deep root growth. Early morning is the best time to water."
    elif any(word in user_message for word in ['fertilizer', 'nutrient']):
        response = "The best fertilizer depends on your soil type. Organic options include compost and manure. For specific recommendations, consider getting a soil test."
    elif any(word in user_message for word in ['soil', 'ph']):
        response = "Most vegetables prefer pH between 6.0-7.0. You can book a soil test through our platform for detailed analysis and recommendations."
    else:
        response = "I'm here to help with your farming questions! You can ask me about pest control, irrigation, fertilizers, soil health, or crop management."
    
    return ChatResponse(
        response=response,
        session_id=message.session_id
    )

@app.get("/api/market/prices")
async def get_market_prices(crop: Optional[str] = None):
    """
    Get current market prices for crops
    """
    mock_prices = {
        "tomato": {"price": 45, "unit": "kg", "trend": "up"},
        "potato": {"price": 25, "unit": "kg", "trend": "stable"},
        "wheat": {"price": 2200, "unit": "quintal", "trend": "up"},
        "rice": {"price": 3200, "unit": "quintal", "trend": "stable"},
        "corn": {"price": 1800, "unit": "quintal", "trend": "down"}
    }
    
    if crop:
        return mock_prices.get(crop.lower(), {})
    return mock_prices

@app.get("/api/experts")
async def get_experts():
    """
    Get list of agricultural experts
    """
    return [
        {
            "id": 1,
            "name": "Dr. Rajesh Kumar",
            "specialization": "Soil Science",
            "experience": "15 years",
            "rating": 4.8,
            "available": True
        },
        {
            "id": 2,
            "name": "Dr. Priya Singh",
            "specialization": "Plant Pathology",
            "experience": "12 years",
            "rating": 4.9,
            "available": True
        }
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
