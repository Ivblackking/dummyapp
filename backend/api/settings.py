import os
from dotenv import load_dotenv


load_dotenv()


PROJECT_NAME="DummyApp Backend"

CLEAR_DB=False
POSTGRES_HOST=os.environ.get("POSTGRES_HOST")
POSTGRES_DB=os.environ.get("POSTGRES_DB")
POSTGRES_USER=os.environ.get("POSTGRES_USER")
POSTGRES_PASSWORD=os.environ.get("POSTGRES_PASSWORD")

DATABASE_URL=f"postgresql+asyncpg://{POSTGRES_USER}:{POSTGRES_PASSWORD}@{POSTGRES_HOST}:5432/{POSTGRES_DB}"

DUMMYJSON_BASE_URL = "https://dummyjson.com"
