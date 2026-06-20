import cv2
import asyncio
from ai_model.detector import detector
from core.redis_client import redis_publisher
from datetime import datetime, timezone


class VideoService:
    def __init__(self):
        self.cap = None
        self.running = False

    async def start(self, camera_id="CAM_001"):
        self.cap = cv2.VideoCapture(0)

        if not self.cap.isOpened():
            raise Exception("Impossible d'ouvrir la webcam")

        self.running = True
        frame_count = 0

        while self.running:
            ret, frame = self.cap.read()

            if not ret:
                await asyncio.sleep(1)
                continue

            frame_count += 1

            # Analyser 1 frame sur 30 (~1 sec si webcam 30 FPS)
            if frame_count % 30 == 0:
                try:
                    result = detector.analyze_frame(frame)
                    result["timestamp"] = datetime.now(
                        timezone.utc
                    ).isoformat()

                    await redis_publisher.publish_traffic_update(
                        camera_id,
                        result,
                    )

                    print({
                        "camera_id": camera_id,
                        "vehicle_count": result["vehicle_count"],
                        "congestion_level": result["congestion_level"],
                    })

                except Exception as e:
                    print(f"Erreur analyse vidéo: {e}")

            await asyncio.sleep(0.01)

    def stop(self):
        self.running = False

        if self.cap:
            self.cap.release()


video_service = VideoService()