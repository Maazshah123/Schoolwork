import json
from pathlib import Path

from fastapi import APIRouter
from fastapi.responses import JSONResponse

router = APIRouter()

# backend/app/api/routes/config.py → backend/data
_DATA_DIR = Path(__file__).resolve().parent.parent.parent.parent / "data"


def _load_json(name: str) -> dict | list:
    path = _DATA_DIR / f"{name}.json"
    with path.open(encoding="utf-8") as f:
        return json.load(f)


@router.get("/letters", summary="Ordered Arabic letters + lesson metadata (JSON)")
def get_letters_config() -> JSONResponse:
    """Static JSON config for the frontend; later can merge DB-driven overrides."""
    payload = _load_json("letters")
    return JSONResponse(content=payload)
