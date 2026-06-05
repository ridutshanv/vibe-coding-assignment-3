"""Shift endpoints, including publishing the roster."""

from fastapi import APIRouter

from ..db import repo
from ..models import PublishRequest, Shift, ShiftCreate

router = APIRouter(prefix="/api/shifts", tags=["shifts"])


def _serialize(payload: ShiftCreate) -> dict:
    row = payload.model_dump()
    # Convert date/time objects to ISO strings for storage / JSON.
    row["shift_date"] = payload.shift_date.isoformat()
    row["start_time"] = payload.start_time.strftime("%H:%M")
    row["end_time"] = payload.end_time.strftime("%H:%M")
    return row


@router.get("")
def list_shifts(business_id: str | None = None) -> list[dict]:
    filters = {"business_id": business_id} if business_id else None
    return repo.list("shifts", filters)


@router.post("", response_model=Shift)
def create_shift(payload: ShiftCreate) -> dict:
    return repo.insert("shifts", _serialize(payload))


@router.post("/publish")
def publish(payload: PublishRequest) -> dict:
    updated = repo.update_where(
        "shifts",
        {"business_id": payload.business_id, "status": "draft"},
        {"status": "published"},
    )
    return {"published": len(updated)}
