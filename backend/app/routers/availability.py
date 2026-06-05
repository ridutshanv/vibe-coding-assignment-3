"""Availability endpoints (a worker's weekly availability)."""

from fastapi import APIRouter

from ..db import repo
from ..models import AvailabilitySet

router = APIRouter(prefix="/api/availability", tags=["availability"])


@router.get("")
def get_availability(worker_id: str) -> list[dict]:
    return repo.list("availability", {"worker_id": worker_id})


@router.put("")
def set_availability(payload: AvailabilitySet) -> list[dict]:
    # Replace the worker's existing availability with the submitted set.
    repo.delete_where("availability", {"worker_id": payload.worker_id})
    saved = []
    for item in payload.days:
        saved.append(
            repo.insert(
                "availability",
                {
                    "worker_id": payload.worker_id,
                    "day_of_week": item.day_of_week,
                    "available": item.available,
                },
            )
        )
    return saved
