from functools import lru_cache
from typing import Literal, Self

from pydantic import Field, SecretStr, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

PSYCOPG_PREFIX = "postgresql+psycopg://"


class Settings(BaseSettings):
    """Typed application settings from environment variables and an optional backend/.env file.

    Secrets are typed as SecretStr, so they never appear in logs or reprs.
    """

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
        # A rejected DATABASE_URL can contain the password. Never echo input values in errors.
        hide_input_in_errors=True,
    )

    app_name: str = "Placement Buddy AI API"
    app_env: Literal["development", "test", "production"] = "development"
    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR"] = "INFO"

    database_url: SecretStr = Field(
        ...,
        description="SQLAlchemy URL using the psycopg driver. Required. Never logged.",
    )
    db_pool_size: int = Field(default=5, ge=1, le=50)
    db_max_overflow: int = Field(default=5, ge=0, le=50)
    db_pool_timeout_seconds: float = Field(default=10.0, gt=0, le=60)
    db_connect_timeout_seconds: int = Field(default=5, ge=1, le=30)
    db_echo: bool = False
    cors_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    @property
    def cors_origin_list(self) -> list[str]:
        """Return configured browser origins with whitespace removed and duplicates omitted."""
        origins = (origin.strip() for origin in self.cors_origins.split(","))
        return list(dict.fromkeys(origin for origin in origins if origin))

    @field_validator("database_url")
    @classmethod
    def _require_psycopg_driver(cls, value: SecretStr) -> SecretStr:
        if not value.get_secret_value().startswith(PSYCOPG_PREFIX):
            raise ValueError(f"DATABASE_URL must use the psycopg driver ({PSYCOPG_PREFIX}...)")
        return value

    @model_validator(mode="after")
    def _require_tls_in_production(self) -> Self:
        url = self.database_url.get_secret_value()
        if self.app_env == "production" and "sslmode=require" not in url:
            raise ValueError("DATABASE_URL must include sslmode=require when APP_ENV=production")
        return self


@lru_cache
def get_settings() -> Settings:
    """Return the process-wide settings. Cached so the environment is read once."""
    return Settings()  # type: ignore[call-arg]  # DATABASE_URL is supplied by the environment
