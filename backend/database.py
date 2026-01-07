import os
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from urllib.parse import quote_plus

# Load environment variables
load_dotenv()

# Get database credentials from environment
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "5432")
DB_NAME = os.getenv("DB_NAME", "vetri_dqx")
DB_USER = os.getenv("DB_USER", "postgres")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")

# URL encode the password to handle special characters like @
encoded_password = quote_plus(DB_PASSWORD)

# Construct PostgreSQL connection URL
DATABASE_URL = f"postgresql://{DB_USER}:{encoded_password}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

# Try PostgreSQL, fallback to SQLite
engine = None
using_sqlite = False

try:
    print(f"Attempting to connect to PostgreSQL: {DB_HOST}:{DB_PORT}/{DB_NAME}")
    engine = create_engine(
        DATABASE_URL,
        pool_pre_ping=True,
        pool_recycle=300,
        echo=False  # Set to True for SQL debugging
    )
    # Test the connection
    with engine.connect() as conn:
        conn.execute("SELECT 1")
    print("✓ Successfully connected to PostgreSQL")
except Exception as e:
    print(f"✗ PostgreSQL connection failed: {e}")
    print("⚠ Falling back to SQLite database...")
    
    # Fallback to SQLite
    SQLITE_DB_PATH = os.path.join(os.path.dirname(__file__), "data", "app.db")
    os.makedirs(os.path.dirname(SQLITE_DB_PATH), exist_ok=True)
    SQLITE_URL = f"sqlite:///{SQLITE_DB_PATH}"
    
    engine = create_engine(
        SQLITE_URL,
        connect_args={"check_same_thread": False},
        echo=False
    )
    using_sqlite = True
    print(f"✓ Using SQLite database at: {SQLITE_DB_PATH}")

# Create session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for models
Base = declarative_base()

# Dependency to get database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
