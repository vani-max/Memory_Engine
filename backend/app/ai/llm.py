from groq import Groq

from app.config import settings

LLM_MODEL = "llama-3.3-70b-versatile"

groq_client = Groq(api_key=settings.groq_api_key)
