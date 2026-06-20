import json
import redis.asyncio as aioredis
from core.config import REDIS_HOST, REDIS_PORT, REDIS_CHANNEL


class RedisPublisher:
    """Client Redis asynchrone pour publier les résultats d'analyse."""

    def __init__(self):
        self.client = None

    async def connect(self):
        """Connexion à Redis."""
        self.client = aioredis.Redis(
            host=REDIS_HOST,
            port=REDIS_PORT,
            decode_responses=True,
        )
        await self.client.ping()

    async def publish_traffic_update(self, camera_id: str, data: dict):
        """
        Publie une mise à jour de trafic sur le canal Redis.
        NestJS écoutera ce canal pour diffuser via WebSocket.
        """
        if self.client is None:
            raise ConnectionError("Client Redis non connecté")

        message = {
            "cameraId": camera_id,
            "level": data["congestion_level"],
            "vehicleCount": data["vehicle_count"],
            "timestamp": data.get("timestamp", ""),
        }
        await self.client.publish(REDIS_CHANNEL, json.dumps(message))

    async def close(self):
        """Ferme la connexion Redis."""
        if self.client:
            await self.client.close()


# Instance singleton
redis_publisher = RedisPublisher()