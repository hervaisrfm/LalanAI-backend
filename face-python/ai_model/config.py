from core.config import (
    MODEL_PATH,
    CONFIDENCE_THRESHOLD,
    LIGHT_TRAFFIC_MAX,
    MODERATE_TRAFFIC_MAX,
)

YOLO_CONFIG = {
    "model_path": MODEL_PATH,
    "confidence_threshold": CONFIDENCE_THRESHOLD,
    "device": "cpu",          # ou "cuda" si GPU disponible
    "classes": [2, 3, 5, 7],  # COCO: car, motorcycle, bus, truck
}

# Mapping du nombre de véhicules → niveau de congestion
# Les seuils viennent maintenant du .env (core/config.py) au lieu d'être figés ici
HEAVY_TRAFFIC_MAX = MODERATE_TRAFFIC_MAX * 2  # ex: 30 si MODERATE_TRAFFIC_MAX=15

CONGESTION_MAP = [
    {"max_vehicles": LIGHT_TRAFFIC_MAX,    "level": "FLUID",    "label": "Fluide"},
    {"max_vehicles": MODERATE_TRAFFIC_MAX, "level": "MODERATE", "label": "Modéré"},
    {"max_vehicles": HEAVY_TRAFFIC_MAX,    "level": "HEAVY",    "label": "Dense"},
    {"max_vehicles": 999,                  "level": "BLOCKED",  "label": "Bloqué"},
]