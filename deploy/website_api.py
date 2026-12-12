"""Server entry point for connecting the PurezaWala website to the AI backend.

Serves the existing application unchanged and adds one thing the browser needs:
permission for the website's address to call it (CORS).

    ALLOWED_ORIGINS=https://your-site.vercel.app uvicorn deploy.website_api:app --host 0.0.0.0 --port 8000

The /api and /evidence routes have no login of their own, and every visitor shares
one session. Read "Connecting live AI" in website/README.md before exposing this.
"""
import os

from fastapi.middleware.cors import CORSMiddleware

from app.main import app

origins = [o.strip().rstrip("/") for o in os.getenv("ALLOWED_ORIGINS", "").split(",") if o.strip()]
if not origins or "*" in origins:
    raise RuntimeError("Set ALLOWED_ORIGINS to the website's exact address, for example https://your-site.vercel.app")

app.add_middleware(CORSMiddleware, allow_origins=origins, allow_methods=["GET", "POST"], allow_headers=["Content-Type"])
