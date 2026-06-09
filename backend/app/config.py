"""Application configuration loaded from environment variables.

Sensitive values (Supabase keys) are read from the environment only and are never
hardcoded. See docs/assignment-03-fullstack/deployment-guide.md.
"""

import os

from dotenv import load_dotenv

load_dotenv()

PRODUCTION_FRONTEND_ORIGIN = "https://vibe-coding-assignment-3-frontend.vercel.app"
LOCAL_FRONTEND_ORIGIN = "http://localhost:5173"


def _default_frontend_origin() -> str:
    if os.getenv("VERCEL") == "1" or os.getenv("VERCEL_ENV"):
        return PRODUCTION_FRONTEND_ORIGIN
    return LOCAL_FRONTEND_ORIGIN


def _parse_origins(raw_value: str) -> list[str]:
    origins = [origin.strip().rstrip("/") for origin in raw_value.split(",")]
    return [origin for origin in origins if origin]


class Settings:
    SUPABASE_URL: str = os.getenv("SUPABASE_URL", "")
    SUPABASE_SERVICE_KEY: str = os.getenv("SUPABASE_SERVICE_KEY", "")
    FRONTEND_ORIGIN: str = os.getenv("FRONTEND_ORIGIN", _default_frontend_origin())

    @property
    def cors_allow_origins(self) -> list[str]:
        raw_value = self.FRONTEND_ORIGIN.strip()
        if raw_value == "*":
            return ["*"]
        parsed_origins = _parse_origins(raw_value)
        return parsed_origins or ["*"]

    @property
    def supabase_enabled(self) -> bool:
        """True when both Supabase env vars are present."""
        return bool(self.SUPABASE_URL and self.SUPABASE_SERVICE_KEY)


settings = Settings()