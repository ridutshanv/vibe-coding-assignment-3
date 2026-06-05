"""Business endpoints."""

from fastapi import APIRouter

from ..db import repo
from ..models import Business, BusinessCreate

router = APIRouter(prefix="/api/businesses", tags=["businesses"])


@router.get("")
def list_businesses() -> list[dict]:
    return repo.list("businesses")


@router.post("", response_model=Business)
def create_business(payload: BusinessCreate) -> dict:
    return repo.insert("businesses", payload.model_dump())
