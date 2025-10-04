from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime

# Import des fonctions database
from database import init_database, WinnerDB, ContactMessageDB, ReservationDB, EventDB, PromotionDB

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Initialiser la base de données SQLite
init_database()

# Create the main app
app = FastAPI(title="Casino TRIPLE 7 API - SQLite", version="1.0.0")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],  # En production, spécifier les domaines exacts
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models Pydantic (inchangés)
class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    service: Optional[str] = None
    message: str
    createdAt: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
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
    date: str
    photo: Optional[str] = None
    isActive: bool = True
    createdAt: str = Field(default_factory=lambda: datetime.utcnow().isoformat())

class WinnerCreate(BaseModel):
    name: str
    amount: float
    game: str
    date: str
    photo: Optional[str] = None

class Reservation(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    service: str
    partySize: Optional[int] = None
    preferredDate: Optional[str] = None
    preferredTime: Optional[str] = None
    message: Optional[str] = None
    status: str = "pending"
    createdAt: str = Field(default_factory=lambda: datetime.utcnow().isoformat())

class ReservationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    service: str
    partySize: Optional[int] = None
    preferredDate: Optional[str] = None
    preferredTime: Optional[str] = None
    message: Optional[str] = None

class Event(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    date: str
    time: str
    price: Optional[float] = None
    image: Optional[str] = None
    category: str = "general"
    isActive: bool = True
    createdAt: str = Field(default_factory=lambda: datetime.utcnow().isoformat())

class EventCreate(BaseModel):
    title: str
    description: str
    date: str
    time: str
    price: Optional[float] = None
    image: Optional[str] = None
    category: str = "general"

class Promotion(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    startDate: str
    endDate: str
    discountPercent: Optional[int] = None
    discountAmount: Optional[float] = None
    code: Optional[str] = None
    image: Optional[str] = None
    isActive: bool = True
    createdAt: str = Field(default_factory=lambda: datetime.utcnow().isoformat())

class PromotionCreate(BaseModel):
    title: str
    description: str
    startDate: str
    endDate: str
    discountPercent: Optional[int] = None
    discountAmount: Optional[float] = None
    code: Optional[str] = None
    image: Optional[str] = None

# API Routes
@app.get("/api/")
async def root():
    return {"message": "Bienvenue à l'API Casino TRIPLE 7 - SQLite"}

# Contact Messages Endpoints
@app.post("/api/contact", response_model=dict)
async def create_contact_message(contact_data: ContactMessageCreate):
    try:
        # Créer l'objet contact
        contact_message = ContactMessage(**contact_data.dict())
        
        # Sauvegarder en SQLite
        result = ContactMessageDB.create(contact_message.dict())
        
        return {
            "success": True, 
            "message": "Message envoyé avec succès! Nous vous répondrons dans les plus brefs délais.",
            "id": contact_message.id
        }
    except Exception as e:
        logging.error(f"Error creating contact message: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de l'envoi du message")

@app.get("/api/contact", response_model=dict)
async def get_contact_messages():
    try:
        messages = ContactMessageDB.get_all()
        return {"messages": messages}
    except Exception as e:
        logging.error(f"Error fetching contact messages: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des messages")

# Winners Endpoints
@app.get("/api/winners", response_model=dict)
async def get_winners():
    try:
        winners = WinnerDB.get_active()
        return {"winners": winners}
    except Exception as e:
        logging.error(f"Error fetching winners: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des gagnants")

@app.post("/api/winners", response_model=dict)
async def create_winner(winner_data: WinnerCreate):
    try:
        # Créer l'objet winner
        winner = Winner(**winner_data.dict())
        
        # Sauvegarder en SQLite
        result = WinnerDB.create(winner.dict())
        
        return {
            "success": True,
            "message": "Gagnant ajouté avec succès",
            "winner": result
        }
    except Exception as e:
        logging.error(f"Error creating winner: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de l'ajout du gagnant")

# Reservations Endpoints
@app.post("/api/reservations", response_model=dict)
async def create_reservation(reservation_data: ReservationCreate):
    try:
        # Créer l'objet réservation
        reservation = Reservation(**reservation_data.dict())
        
        # Sauvegarder en SQLite
        result = ReservationDB.create(reservation.dict())
        
        return {
            "success": True,
            "message": "Réservation créée avec succès! Nous vous confirmerons les détails sous peu.",
            "reservation": result
        }
    except Exception as e:
        logging.error(f"Error creating reservation: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la création de la réservation")

@app.get("/api/reservations", response_model=dict)
async def get_reservations():
    try:
        reservations = ReservationDB.get_all()
        return {"reservations": reservations}
    except Exception as e:
        logging.error(f"Error fetching reservations: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des réservations")

# Events Endpoints
@app.get("/api/events", response_model=dict)
async def get_events():
    try:
        events = EventDB.get_all()
        return {"events": events}
    except Exception as e:
        logging.error(f"Error fetching events: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des événements")

@app.get("/api/events/active", response_model=dict)
async def get_active_events():
    try:
        events = EventDB.get_active()
        return {"events": events}
    except Exception as e:
        logging.error(f"Error fetching active events: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des événements actifs")

@app.post("/api/events", response_model=dict)
async def create_event(event_data: EventCreate):
    try:
        # Créer l'objet événement
        event = Event(**event_data.dict())
        
        # Sauvegarder en SQLite
        result = EventDB.create(event.dict())
        
        return {
            "success": True,
            "message": "Événement ajouté avec succès",
            "event": result
        }
    except Exception as e:
        logging.error(f"Error creating event: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de l'ajout de l'événement")

# Promotions Endpoints
@app.get("/api/promotions", response_model=dict)
async def get_promotions():
    try:
        promotions = PromotionDB.get_all()
        return {"promotions": promotions}
    except Exception as e:
        logging.error(f"Error fetching promotions: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des promotions")

@app.get("/api/promotions/active", response_model=dict)
async def get_active_promotions():
    try:
        promotions = PromotionDB.get_active()
        return {"promotions": promotions}
    except Exception as e:
        logging.error(f"Error fetching active promotions: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération des promotions actives")

@app.post("/api/promotions", response_model=dict)
async def create_promotion(promotion_data: PromotionCreate):
    try:
        # Créer l'objet promotion
        promotion = Promotion(**promotion_data.dict())
        
        # Sauvegarder en SQLite
        result = PromotionDB.create(promotion.dict())
        
        return {
            "success": True,
            "message": "Promotion ajoutée avec succès",
            "promotion": result
        }
    except Exception as e:
        logging.error(f"Error creating promotion: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de l'ajout de la promotion")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)