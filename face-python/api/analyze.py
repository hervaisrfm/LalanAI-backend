from datetime import datetime, timezone
import asyncio
from fastapi import APIRouter, UploadFile, File, Form, HTTPException

from ai_model.detector import detector
from core.redis_client import redis_publisher
from services.video_service import video_service

router = APIRouter(prefix="/analyze", tags=["Analyse Trafic"])

video_task = None


# =========================
# MODE IMAGE
# =========================
@router.post("")
async def analyze_traffic(
    camera_id: str = Form(...),
    image: UploadFile = File(...),
):
    """
    Analyse une image envoyée depuis une caméra/mobile.
    """

    if not camera_id:
        raise HTTPException(status_code=400, detail="camera_id requis")

    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Le fichier doit être une image")

    image_bytes = await image.read()

    if len(image_bytes) == 0:
        raise HTTPException(status_code=400, detail="Image vide")

    try:
        result = detector.analyze_image(image_bytes)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Erreur d'analyse IA : {str(e)}"
        )

    result["timestamp"] = datetime.now(timezone.utc).isoformat()

    try:
        await redis_publisher.publish_traffic_update(camera_id, result)
    except Exception as e:
        print(f"⚠️ Redis indisponible : {e}")

    return {
        "camera_id": camera_id,
        "congestion_level": result["congestion_level"],
        "vehicle_count": result["vehicle_count"],
        "timestamp": result["timestamp"],
    }


# =========================
# MODE VIDEO WEBCAM
# =========================
@router.post("/start-video")
async def start_video(camera_id: str = Form(...)):
    """
    Démarre l'analyse temps réel pour une caméra spécifique.
    """
    global video_task

    if not camera_id:
        raise HTTPException(status_code=400, detail="camera_id requis")

    if video_task and not video_task.done():
        raise HTTPException(
            status_code=400,
            detail="Analyse vidéo déjà en cours"
        )

    video_task = asyncio.create_task(
        video_service.start(camera_id=camera_id)
    )

    return {
        "message": "Analyse vidéo démarrée",
        "camera_id": camera_id
    }


# =========================
# STOP VIDEO WEBCAM
# =========================
@router.post("/stop-video")
async def stop_video(camera_id: str = Form(...)):
    global video_task

    if not camera_id:
        raise HTTPException(status_code=400, detail="camera_id requis")

    video_service.stop()  # ❌ pas de param

    if video_task:
        video_task.cancel()
        video_task = None

    return {
        "message": "Analyse vidéo arrêtée",
        "camera_id": camera_id
    }