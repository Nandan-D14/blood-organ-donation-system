from functools import lru_cache
from typing import List
import os

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file="backend/.env", env_file_encoding="utf-8", extra="ignore")

    backend_cors_origins: List[str] = ["http://localhost:5173", "http://localhost:3000"]

    @property
    def database_url(self) -> str:
        # Build database URL manually to handle special characters
        return "mysql+pymysql://root:NandanD14@SQL@localhost:3306/blood_organs_donation"


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()
