import pytest
from pydantic import ValidationError

from tests.conftest import UNREACHABLE_URL, make_settings

SECRET = "test-only-password"


def test_defaults_are_safe_for_development() -> None:
    settings = make_settings()
    assert settings.app_env == "development"
    assert settings.log_level == "INFO"
    assert settings.db_pool_size == 5


def test_database_url_is_required(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("DATABASE_URL", raising=False)
    with pytest.raises(ValidationError):
        from app.core.config import Settings

        Settings(_env_file=None)  # type: ignore[call-arg]


@pytest.mark.parametrize(
    "url",
    [
        "postgresql://user:pw@host/db",
        "postgresql+asyncpg://user:pw@host/db",
        "sqlite:///local.db",
    ],
)
def test_rejects_non_psycopg_driver(url: str) -> None:
    with pytest.raises(ValidationError, match="psycopg driver"):
        make_settings(database_url=url)


def test_production_requires_tls() -> None:
    with pytest.raises(ValidationError, match="sslmode=require"):
        make_settings(database_url=UNREACHABLE_URL, app_env="production")


def test_production_accepts_tls_url() -> None:
    url = UNREACHABLE_URL + "?sslmode=require"
    settings = make_settings(database_url=url, app_env="production")
    assert settings.app_env == "production"


def test_secret_never_appears_in_repr_or_errors() -> None:
    settings = make_settings()
    assert SECRET not in repr(settings)
    assert SECRET not in str(settings.model_dump())
    try:
        make_settings(database_url="sqlite:///" + SECRET)
    except ValidationError as error:
        assert SECRET not in str(error)
    else:
        pytest.fail("expected a validation error")


def test_environment_variables_are_typed(monkeypatch: pytest.MonkeyPatch) -> None:
    from app.core.config import Settings

    monkeypatch.setenv("DATABASE_URL", UNREACHABLE_URL)
    monkeypatch.setenv("DB_POOL_SIZE", "8")
    monkeypatch.setenv("APP_ENV", "test")
    settings = Settings(_env_file=None)  # type: ignore[call-arg]
    assert settings.db_pool_size == 8


def test_cors_origins_are_normalized() -> None:
    settings = make_settings(
        cors_origins=" https://app.example.com,https://app.example.com, https://admin.example.com ",
    )
    assert settings.cors_origin_list == [
        "https://app.example.com",
        "https://admin.example.com",
    ]
