from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = 'AI Agent Job Application Tracker API'
    api_v1_prefix: str = '/api/v1'
    secret_key: str = 'change-me'
    algorithm: str = 'HS256'
    access_token_expire_hours: int = 24
    database_url: str = 'sqlite:///./job_tracker.db'
    redis_url: str = 'redis://localhost:6379/0'
    gmail_client_id: str = ''
    gmail_client_secret: str = ''
    openai_api_key: str = ''
    model_config = SettingsConfigDict(env_file='.env', extra='ignore')

settings = Settings()
