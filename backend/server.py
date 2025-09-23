from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Casino TRIPLE 7 API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Casino Models
class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    service: Optional[str] = None
    message: str
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    status: str = "new"

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    service: Optional[str] = None
    message: str

class Winner(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    amount: float
    game: str
    date: datetime
    photo: Optional[str] = None
    isActive: bool = True
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class WinnerCreate(BaseModel):
    name: str
    amount: float
    game: str
    date: datetime
    photo: Optional[str] = None

class Reservation(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    service: str
    partySize: Optional[int] = None
    preferredDate: Optional[datetime] = None
    preferredTime: Optional[str] = None
    message: Optional[str] = None
    status: str = "pending"
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class ReservationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    service: str
    partySize: Optional[int] = None
    preferredDate: Optional[datetime] = None
    preferredTime: Optional[str] = None
    message: Optional[str] = None

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Bienvenue à l'API Casino TRIPLE 7"}

# Contact Messages Endpoints
@api_router.post("/contact", response_model=dict)
async def create_contact_message(contact_data: ContactMessageCreate):
    try:
        contact_message = ContactMessage(**contact_data.dict())
        result = await db.contact_messages.insert_one(contact_message.dict())
        
        return {
            "success": True, 
            "message": "Message envoyé avec succès! Nous vous répondrons dans les plus brefs délais.",
            "id": contact_message.id
        }
    except Exception as e:
        logging.error(f"Error creating contact message: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de l'envoi du message")

@api_router.get("/contact", response_model=dict)
async def get_contact_messages():
    try:
        messages = await db.contact_messages.find({}, {"_id": 0}).sort("createdAt", -1).to_list(100)
        return {"messages": messages}
    except Exception as e:
        logging.error(f"Error fetching contact messages: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des messages")

# Winners Endpoints
@api_router.get("/winners", response_model=dict)
async def get_winners():
    try:
        winners = await db.winners.find({"isActive": True}, {"_id": 0}).sort("date", -1).limit(10).to_list(10)
        return {"winners": winners}
    except Exception as e:
        logging.error(f"Error fetching winners: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des gagnants")

@api_router.post("/winners", response_model=dict)
async def create_winner(winner_data: WinnerCreate):
    try:
        winner = Winner(**winner_data.dict())
        result = await db.winners.insert_one(winner.dict())
        
        return {
            "success": True,
            "message": "Gagnant ajouté avec succès",
            "winner": winner.dict()
        }
    except Exception as e:
        logging.error(f"Error creating winner: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de l'ajout du gagnant")

# Reservations Endpoints
@api_router.post("/reservations", response_model=dict)
async def create_reservation(reservation_data: ReservationCreate):
    try:
        reservation = Reservation(**reservation_data.dict())
        result = await db.reservations.insert_one(reservation.dict())
        
        return {
            "success": True,
            "message": "Réservation créée avec succès! Nous vous confirmerons les détails sous peu.",
            "reservation": reservation.dict()
        }
    except Exception as e:
        logging.error(f"Error creating reservation: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la création de la réservation")

@api_router.get("/reservations", response_model=dict)
async def get_reservations():
    try:
        reservations = await db.reservations.find({}, {"_id": 0}).sort("createdAt", -1).to_list(100)
        return {"reservations": reservations}
    except Exception as e:
        logging.error(f"Error fetching reservations: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des réservations")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
