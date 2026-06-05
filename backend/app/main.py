"""ShiftSync FastAPI application entrypoint."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .db import using_supabase
from .routers import auth, availability, businesses, shifts, swaps, workers

app = FastAPI(
    title="ShiftSync API",
    version="1.0.0",
    description="Backend for the ShiftSync shift-management app (BUS4012 A03).",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_ORIGIN] if settings.FRONTEND_ORIGIN != "*" else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(businesses.router)
app.include_router(workers.router)
app.include_router(shifts.router)
app.include_router(availability.router)
app.include_router(swaps.router)


@app.get("/api/health")
def health() -> dict:
    return {"status": "ok", "datastore": "supabase" if using_supabase() else "in-memory"}


@app.get("/")
def root() -> dict:
    return {"service": "ShiftSync API", "docs": "/docs", "health": "/api/health"}
