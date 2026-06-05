"""Worker endpoints.

Enforces the ethics/consent rule at the data layer: a worker cannot be created
without explicit consent, and a consent timestamp is recorded.
"""

from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException

from ..db import repo
from ..models import Worker, WorkerCreate

router = APIRouter(prefix="/api/workers", tags=["workers"])


@router.get("")
def list_workers(business_id: str | None = None) -> list[dict]:
    filters = {"business_id": business_id} if business_id else None
    return repo.list("workers", filters)


@router.post("", response_model=Worker)
def create_worker(payload: WorkerCreate) -> dict:
    if not payload.consent_given:
        raise HTTPException(
            status_code=400,
            detail="Consent is required before storing worker details.",
        )
    row = payload.model_dump()
    row["consent_at"] = datetime.now(timezone.utc).isoformat()
    return repo.insert("workers", row)
