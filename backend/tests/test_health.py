from app.main import create_app
from fastapi.testclient import TestClient

from tests.conftest import make_settings


def test_healthz_reports_ok_without_touching_the_database(
    client_unreachable_db: TestClient,
) -> None:
    response = client_unreachable_db.get("/healthz")
    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "app": "Placement Buddy AI API",
        "environment": "development",
    }


def test_readyz_returns_503_when_database_is_unreachable(client_unreachable_db: TestClient) -> None:
    response = client_unreachable_db.get("/readyz")
    assert response.status_code == 503
    assert response.json() == {"status": "not_ready", "database": "unavailable"}


def test_readyz_response_leaks_no_connection_details(client_unreachable_db: TestClient) -> None:
    body = client_unreachable_db.get("/readyz").text
    assert "test-only-password" not in body
    assert "127.0.0.1" not in body
    assert "placement_buddy" not in body


def test_docs_are_available_outside_production(client_unreachable_db: TestClient) -> None:
    assert client_unreachable_db.get("/docs").status_code == 200


def test_docs_are_disabled_in_production() -> None:
    settings = make_settings(
        database_url="postgresql+psycopg://u:p@127.0.0.1:1/db?sslmode=require",
        app_env="production",
    )
    # No "with" block: the database is never contacted, and the docs routes are absent.
    client = TestClient(create_app(settings))
    assert client.get("/docs").status_code == 404
    assert client.get("/openapi.json").status_code == 404


def test_healthz_works_in_production_mode() -> None:
    settings = make_settings(
        database_url="postgresql+psycopg://u:p@127.0.0.1:1/db?sslmode=require",
        app_env="production",
    )
    with TestClient(create_app(settings)) as client:
        assert client.get("/healthz").json()["environment"] == "production"


def test_security_headers_are_added() -> None:
    with TestClient(create_app(make_settings())) as client:
        response = client.get("/healthz")
    assert response.headers["x-content-type-options"] == "nosniff"
    assert response.headers["x-frame-options"] == "DENY"
    assert response.headers["referrer-policy"] == "strict-origin-when-cross-origin"


def test_cors_allows_configured_browser_origin() -> None:
    settings = make_settings(cors_origins="https://app.example.com")
    with TestClient(create_app(settings)) as client:
        response = client.get(
            "/healthz",
            headers={"Origin": "https://app.example.com"},
        )
    assert response.headers["access-control-allow-origin"] == "https://app.example.com"


def test_readyz_passes_against_real_database(integration_database_url: str) -> None:
    with TestClient(create_app(make_settings(integration_database_url))) as client:
        response = client.get("/readyz")
    assert response.status_code == 200
    assert response.json() == {"status": "ready", "database": "ok"}
