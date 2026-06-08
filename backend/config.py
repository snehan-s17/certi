import os
from datetime import timedelta
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()


class Config:
    """Base configuration class for CertiGuard AI Backend."""

    # ── Flask Core ─────────────────────────────────────────────────────────────
    SECRET_KEY: str = os.getenv("SECRET_KEY", "fallback-secret-key")
    FLASK_ENV: str = os.getenv("FLASK_ENV", "development")
    DEBUG: bool = os.getenv("FLASK_DEBUG", "True").lower() == "true"

    # ── Database ───────────────────────────────────────────────────────────────
    BASE_DIR: str = os.path.abspath(os.path.dirname(__file__))
    SQLALCHEMY_DATABASE_URI: str = (
        os.getenv("DATABASE_URL")
        or f"sqlite:///{os.path.join(BASE_DIR, 'database', 'database.db')}"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS: bool = False

    # ── JWT ────────────────────────────────────────────────────────────────────
    JWT_SECRET_KEY: str = os.getenv("JWT_SECRET_KEY", "fallback-jwt-secret-key")
    JWT_ACCESS_TOKEN_EXPIRES: timedelta = timedelta(
        seconds=int(os.getenv("JWT_ACCESS_TOKEN_EXPIRES", 86400))
    )
    JWT_TOKEN_LOCATION: list = ["headers"]
    JWT_HEADER_NAME: str = "Authorization"
    JWT_HEADER_TYPE: str = "Bearer"

    # ── CORS ───────────────────────────────────────────────────────────────────
    CORS_ORIGINS: list = [
        os.getenv("CORS_ORIGIN", "http://localhost:3000"),
        "http://localhost:3001",
        "http://127.0.0.1:3000",
    ]

    # ── File Uploads ───────────────────────────────────────────────────────────
    MAX_CONTENT_LENGTH: int = int(
        os.getenv("MAX_CONTENT_LENGTH", 16 * 1024 * 1024)  # 16 MB default
    )
    UPLOAD_FOLDER: str = os.path.join(BASE_DIR, os.getenv("UPLOAD_FOLDER", "uploads"))
    ALLOWED_EXTENSIONS: set = {"png", "jpg", "jpeg", "gif", "webp", "pdf"}


class DevelopmentConfig(Config):
    DEBUG = True


class ProductionConfig(Config):
    DEBUG = False


# Config selector
config_map = {
    "development": DevelopmentConfig,
    "production": ProductionConfig,
}


def get_config() -> Config:
    env = os.getenv("FLASK_ENV", "development")
    return config_map.get(env, DevelopmentConfig)
