import os
from dotenv import load_dotenv
from pydantic_settings import BaseSettings, SettingsConfigDict

# Determine the directory where .env is located (root of backend folder)
BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
env_path = os.path.join(BACKEND_DIR, ".env")

# Safely load the .env file using python-dotenv
if os.path.exists(env_path):
    load_dotenv(dotenv_path=env_path)
else:
    load_dotenv()

class Settings(BaseSettings):
    app_name: str = "Poko AI Backend"
    environment: str = "development"
    
    # Google Gemini API key configured from environment
    gemini_api_key: str | None = None
    
    # Supabase PostgreSQL connection string
    # Example: postgresql://user:password@host:port/database
    database_url: str | None = None
    
    # Model config to integrate environment variables and allow extra settings
    model_config = SettingsConfigDict(
        env_file=env_path,
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()
