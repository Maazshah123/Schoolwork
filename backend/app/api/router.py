from fastapi import APIRouter

from app.api.routes import config as config_routes
from app.api.routes import health

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(config_routes.router, prefix="/config", tags=["config"])
