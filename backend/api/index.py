"""Vercel Python serverless entrypoint.

Vercel looks for an `app` ASGI callable in this module. We re-export the FastAPI
app from app.main.
"""

from app.main import app  # noqa: F401
