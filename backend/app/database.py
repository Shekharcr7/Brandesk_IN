import logging
import os
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, declarative_base
from .config import DATABASE_URL, ALLOW_SQLITE_FALLBACK, BASE_DIR

logger = logging.getLogger("brandesk.db")

def _normalize_pg_url(url: str) -> str:
    if url.startswith("postgres://"):
        return "postgresql+psycopg://" + url[len("postgres://"):]
    if url.startswith("postgresql://"):
        return "postgresql+psycopg://" + url[len("postgresql://"):]
    return url


def _create_engine():
    if DATABASE_URL.startswith("sqlite"):
        return create_engine(DATABASE_URL, connect_args={"check_same_thread": False})

    pg_url = _normalize_pg_url(DATABASE_URL)
    if os.getenv("RENDER") and ("localhost" in pg_url or "127.0.0.1" in pg_url):
        raise RuntimeError(
            "DATABASE_URL is not configured in Render Environment Variables "
            "(it is still defaulting to localhost:5432). Set DATABASE_URL to your "
            "Neon PostgreSQL connection string in Render -> Service -> Environment."
        )

    pg_engine = create_engine(pg_url, pool_pre_ping=True)
    try:
        with pg_engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        logger.info("Connected to PostgreSQL database.")
        return pg_engine
    except Exception as exc:
        if not ALLOW_SQLITE_FALLBACK:
            raise exc
        logger.warning(
            "PostgreSQL unavailable (%s); falling back to local SQLite for development.",
            exc,
        )
        sqlite_path = BASE_DIR / "brandesk_local.db"
        return create_engine(
            f"sqlite:///{sqlite_path}",
            connect_args={"check_same_thread": False},
        )

engine = _create_engine()
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
