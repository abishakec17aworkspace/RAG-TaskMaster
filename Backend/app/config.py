
import os
from dotenv import load_dotenv

# Load variables from Backend/.env
load_dotenv()

class Settings:
    SUPABASE_URL = os.getenv("SUPABASE_URL")
    SUPABASE_KEY = os.getenv("SUPABASE_KEY")

    DATABASE_URL = os.getenv("DATABASE_URL")


settings = Settings()

# Validate configuration
if not settings.SUPABASE_URL:
    raise ValueError("SUPABASE_URL is missing in .env")

if not settings.SUPABASE_KEY:
    raise ValueError("SUPABASE_KEY is missing in .env")

if not settings.DATABASE_URL:
    raise ValueError("DATABASE_KEY is missing in .env")
