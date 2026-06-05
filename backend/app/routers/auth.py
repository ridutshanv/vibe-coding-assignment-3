"""Mock authentication.

The MVP/A3 brief does not require a real identity provider; this returns a user
object based on the selected role so the frontend can route accordingly. Real
auth would be added here (e.g. Supabase Auth) in a production build.
"""

from fastapi import APIRouter

from ..models import LoginRequest, LoginResponse

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/login", response_model=LoginResponse)
def login(payload: LoginRequest) -> LoginResponse:
    name = "Manager" if payload.role == "manager" else "Worker"
    return LoginResponse(email=payload.email, role=payload.role, name=name)
