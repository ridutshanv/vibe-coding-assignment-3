"""Pydantic request/response models for the ShiftSync API."""

from datetime import date, time
from typing import Optional

from pydantic import BaseModel, Field

# --- Auth -----------------------------------------------------------------


class LoginRequest(BaseModel):
    email: str
    password: str
    role: str = Field(pattern="^(manager|worker)$")


class LoginResponse(BaseModel):
    email: str
    role: str
    name: str


# --- Business -------------------------------------------------------------


class BusinessCreate(BaseModel):
    name: str
    type: Optional[str] = None
    timezone: str = "Australia/Sydney"


class Business(BusinessCreate):
    id: str


# --- Worker ---------------------------------------------------------------


class WorkerCreate(BaseModel):
    business_id: Optional[str] = None
    name: str
    mobile: str
    role: Optional[str] = None
    max_hours: int = 38
    consent_given: bool = False


class Worker(WorkerCreate):
    id: str
    consent_at: Optional[str] = None


# --- Shift ----------------------------------------------------------------


class ShiftCreate(BaseModel):
    business_id: Optional[str] = None
    shift_date: date
    start_time: time
    end_time: time
    role: Optional[str] = None
    assigned_worker_id: Optional[str] = None
    status: str = Field(default="draft", pattern="^(draft|published|swap_requested)$")
    notes: Optional[str] = None


class Shift(ShiftCreate):
    id: str


class PublishRequest(BaseModel):
    business_id: str


# --- Availability ---------------------------------------------------------


class AvailabilityItem(BaseModel):
    day_of_week: str = Field(pattern="^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$")
    available: bool


class AvailabilitySet(BaseModel):
    worker_id: str
    days: list[AvailabilityItem]


# --- Swap requests --------------------------------------------------------


class SwapCreate(BaseModel):
    shift_id: str
    requester_id: str
    reason: Optional[str] = None


class SwapRequest(SwapCreate):
    id: str
    status: str = "pending"
