import logging

from fastapi import APIRouter, Response, status
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.api.deps import SessionDep, SettingsDep
from app.schemas.health import HealthResponse, ReadinessResponse

logger = logging.getLogger(__name__)

router = APIRouter(tags=["health"])


@router.get("/healthz", response_model=HealthResponse)
def healthz(settings: SettingsDep) -> HealthResponse:
    """Liveness: the process is running. Does not touch the database."""
    return HealthResponse(status="ok", app=settings.app_name, environment=settings.app_env)


@router.get(
    "/readyz",
    response_model=ReadinessResponse,
    responses={status.HTTP_503_SERVICE_UNAVAILABLE: {"model": ReadinessResponse}},
)
def readyz(session: SessionDep, response: Response) -> ReadinessResponse:
    """Readiness: the database answers a trivial query. Error details are logged, never returned."""
    try:
        session.execute(text("SELECT 1"))
    except SQLAlchemyError as exc:
        # Log the exception class only: driver messages can contain host details.
        logger.warning("Readiness check failed: database unavailable (%s)", type(exc).__name__)
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
        return ReadinessResponse(status="not_ready", database="unavailable")
    return ReadinessResponse(status="ready", database="ok")
