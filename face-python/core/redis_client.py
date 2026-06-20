import json
import redis.asyncio as aioredis
from core.config import REDIS_HOST, REDIS_PORT

class RedisPublisher:
    def __init__(self):
        self.client = None

    async def connect(self):
        self.client = aioredis.Redis(
            host=REDIS_HOST,
            port=REDIS_PORT,
            decode_responses=True,
        )
        await self.client.ping()
        print("✅ Redis publisher connected")

    async def publish_traffic_update(self, camera_id: str, data: dict):
        if not self.client:
            raise ConnectionError("Redis non connecté")

        message = {
            "camera_id": camera_id,
            "congestion_level": data["congestion_level"],
            "vehicle_count": data["vehicle_count"],
            "timestamp": data.get("timestamp", ""),
        }

        print("📤 Publishing to Redis:", message)

        await self.client.publish(
            "traffic",   # 🔥 FIX IMPORTANT
            json.dumps(message)
        )

    async def close(self):
        if self.client:
            await self.client.close()


redis_publisher = RedisPublisher()