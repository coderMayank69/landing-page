from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
from datetime import datetime
from typing import List, Optional
import sqlite3
import os

from models import ContactRequest, DemoBookingRequest, LeadResponse


DB_PATH = os.getenv("DB_PATH", "leads.db")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()


def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            business TEXT NOT NULL,
            phone TEXT NOT NULL,
            message TEXT,
            source TEXT DEFAULT 'contact_form',
            created_at TEXT DEFAULT (datetime('now'))
        )
    """)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS demo_bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            business TEXT NOT NULL,
            phone TEXT NOT NULL,
            email TEXT,
            preferred_slot TEXT,
            created_at TEXT DEFAULT (datetime('now'))
        )
    """)
    conn.commit()
    conn.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="AgentHub AI — Backend API",
    description="Lead capture and demo booking backend for AgentHub AI landing page.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        os.getenv("FRONTEND_URL", "*"),
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["Health"])
def health_check():
    return {
        "status": "ok",
        "service": "AgentHub AI API",
        "timestamp": datetime.utcnow().isoformat(),
    }


@app.post("/api/contact", status_code=201, tags=["Leads"])
def submit_contact(payload: ContactRequest, db: sqlite3.Connection = Depends(get_db)):
    """Save a contact/demo request from the landing page form."""
    try:
        cursor = db.cursor()
        cursor.execute(
            """INSERT INTO leads (name, business, phone, message, source)
               VALUES (?, ?, ?, ?, ?)""",
            (payload.name, payload.business, payload.phone, payload.message or "", "contact_form"),
        )
        db.commit()
        lead_id = cursor.lastrowid
        return {
            "success": True,
            "message": "Thank you! We'll reach out within 24 hours.",
            "lead_id": lead_id,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save lead: {str(e)}")


@app.post("/api/book-demo", status_code=201, tags=["Leads"])
def book_demo(payload: DemoBookingRequest, db: sqlite3.Connection = Depends(get_db)):
    """Book a demo slot."""
    try:
        cursor = db.cursor()
        cursor.execute(
            """INSERT INTO demo_bookings (name, business, phone, email, preferred_slot)
               VALUES (?, ?, ?, ?, ?)""",
            (
                payload.name,
                payload.business,
                payload.phone,
                payload.email or "",
                payload.preferred_slot or "",
            ),
        )
        db.commit()
        booking_id = cursor.lastrowid
        return {
            "success": True,
            "message": "Demo booked! Our team will confirm the slot shortly.",
            "booking_id": booking_id,
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to book demo: {str(e)}")


@app.get("/api/leads", response_model=List[LeadResponse], tags=["Admin"])
def list_leads(
    limit: int = 50,
    offset: int = 0,
    db: sqlite3.Connection = Depends(get_db),
):
    """List all captured leads (admin endpoint)."""
    cursor = db.cursor()
    cursor.execute(
        "SELECT * FROM leads ORDER BY created_at DESC LIMIT ? OFFSET ?",
        (limit, offset),
    )
    rows = cursor.fetchall()
    return [dict(r) for r in rows]
