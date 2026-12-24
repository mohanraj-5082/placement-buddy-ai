from collections.abc import Iterator
from typing import Annotated

from fastapi import Depends, Request
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import Settings


def get_settings(request: Request) -> Settings:
    settings = request.app.state.settings
    if not isinstance(settings, Settings):
        raise RuntimeError("Application settings were not initialised")
    return settings


def get_db_session(request: Request) -> Iterator[Session]:
    """Yield one session per request. Closing it returns the connection to the pool."""
    factory = request.app.state.session_factory
    if not isinstance(factory, sessionmaker):
        raise RuntimeError("Database session factory was not initialised")
    with factory() as session:
        yield session


SettingsDep = Annotated[Settings, Depends(get_settings)]
SessionDep = Annotated[Session, Depends(get_db_session)]
