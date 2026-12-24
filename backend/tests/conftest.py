import os
from collections.abc import Iterator
from typing import Any

import pytest
from app.core.config import Settings
from app.main import create_app
from fastapi.testclient import TestClient

# Deliberately unreachable: port 1 has no listener, so connections are refused immediately.
# The password is a placeholder for tests only and is never a real credential.
UNREACHABLE_URL = (
    "postgresql+psycopg://placement_buddy:test-only-password@127.0.0.1:1/placement_buddy"
)


def make_settings(database_url: str = UNREACHABLE_URL, **overrides: Any) -> Settings:
    """Build settings without reading any .env file or the developer's environment."""
    values: dict[str, Any] = {"database_url": database_url, **overrides}
    return Settings(_env_file=None, **values)  # type: ignore[call-arg]


@pytest.fixture
def client_unreachable_db() -> Iterator[TestClient]:
    with TestClient(create_app(make_settings())) as client:
        yield client


@pytest.fixture
def integration_database_url() -> str:
    url = os.environ.get("TEST_DATABASE_URL")
    if not url:
        pytest.skip("TEST_DATABASE_URL is not set, so the PostgreSQL integration test is skipped")
    return url
