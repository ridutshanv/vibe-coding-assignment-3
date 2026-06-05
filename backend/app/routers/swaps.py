"""Swap request endpoints."""

from fastapi import APIRouter

from ..db import repo
from ..models import SwapCreate, SwapRequest

router = APIRouter(prefix="/api/swaps", tags=["swaps"])


@router.get("")
def list_swaps() -> list[dict]:
    return repo.list("swap_requests")


@router.post("", response_model=SwapRequest)
def create_swap(payload: SwapCreate) -> dict:
    row = payload.model_dump()
    row["status"] = "pending"
    created = repo.insert("swap_requests", row)
    # Flag the underlying shift so the roster reflects the pending swap.
    repo.update_where("shifts", {"id": payload.shift_id}, {"status": "swap_requested"})
    return created
