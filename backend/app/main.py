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
    allow_origins=settings.cors_allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def _ensure_cors_header(request, call_next):
    """Fallback to ensure the Access-Control-Allow-Origin header is present.

    Some deployment environments or intermediary proxies can strip CORS
    headers. This middleware ensures a sensible header is present when the
    CORSMiddleware did not already add one.
    """
    response = await call_next(request)
    # header names are case-insensitive
    header_names = {k.lower() for k in response.headers.keys()}
    if "access-control-allow-origin" not in header_names:
        origins = settings.cors_allow_origins
        # prefer a single explicit origin, otherwise allow all
        origin = origins[0] if len(origins) == 1 else "*"
        response.headers["Access-Control-Allow-Origin"] = origin
    return response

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