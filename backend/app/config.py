"""Application configuration loaded from environment variables.

Sensitive values (Supabase keys) are read from the environment only and are never
hardcoded. See docs/assignment-03-fullstack/deployment-guide.md.
"""

import os

from dotenv import load_dotenv

load_dotenv()


class Settings:
    SUPABASE_URL: str = os.getenv("SUPABASE_URL", "")
    SUPABASE_SERVICE_KEY: str = os.getenv("SUPABASE_SERVICE_KEY", "")
    FRONTEND_ORIGIN: str = os.getenv("FRONTEND_ORIGIN", "*")

    @property
    def supabase_enabled(self) -> bool:
        """True when both Supabase env vars are present."""
        return bool(self.SUPABASE_URL and self.SUPABASE_SERVICE_KEY)


settings = Settings()
