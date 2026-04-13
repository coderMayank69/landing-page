from pydantic import BaseModel, field_validator
from typing import Optional


class ContactRequest(BaseModel):
    name: str
    business: str
    phone: str
    message: Optional[str] = None

    @field_validator("name", "business", "phone")
    @classmethod
    def not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Field cannot be empty")
        return v.strip()

    @field_validator("phone")
    @classmethod
    def valid_phone(cls, v: str) -> str:
        digits = "".join(c for c in v if c.isdigit())
        if len(digits) < 7:
            raise ValueError("Please provide a valid phone number")
        return v.strip()


class DemoBookingRequest(BaseModel):
    name: str
    business: str
    phone: str
    email: Optional[str] = None
    preferred_slot: Optional[str] = None

    @field_validator("name", "business", "phone")
    @classmethod
    def not_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Field cannot be empty")
        return v.strip()


class LeadResponse(BaseModel):
    id: int
    name: str
    business: str
    phone: str
    message: Optional[str]
    source: str
    created_at: str
