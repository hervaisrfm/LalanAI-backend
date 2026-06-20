import os
from dotenv import load_dotenv

load_dotenv()

# --- Redis ---
REDIS_HOST = os.getenv("REDIS_HOST", "localhost")
REDIS_PORT = int(os.getenv("REDIS_PORT", 6379))
REDIS_CHANNEL = os.getenv("REDIS_CHANNEL", "traffic:updates")

# --- Modèle IA ---
# Utiliser un modèle plus précis que yolov8n
MODEL_PATH = os.getenv("MODEL_PATH", "ai_model/yolov8s.pt")

# Réduire confidence pour détecter plus d’objets
CONFIDENCE_THRESHOLD = float(
    os.getenv("CONFIDENCE_THRESHOLD", "0.10")
)

# --- Serveur ---
HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", 8000))

# --- Seuils de congestion ---
LIGHT_TRAFFIC_MAX = int(os.getenv("LIGHT_TRAFFIC_MAX", "8"))
MODERATE_TRAFFIC_MAX = int(os.getenv("MODERATE_TRAFFIC_MAX", "20"))