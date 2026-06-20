from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.analyze import router as analyze_router
from core.redis_client import redis_publisher
from core.config import HOST, PORT


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 Connexion à Redis...")
    try:
        await redis_publisher.connect()
        print("✅ Redis connecté")
    except Exception as e:
        print(f"⚠️  Redis non disponible : {e}")
    yield
    print("🛑 Fermeture de Redis...")
    await redis_publisher.close()


app = FastAPI(
    title="Traffic Analyzer API",
    description="Analyse de congestion trafic via IA (YOLOv8) - Hackathon",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS : credentials + wildcard "*" est invalide pour les navigateurs.
# Pour du dev sans cookies/auth, on désactive simplement les credentials.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze_router)


@app.get("/health")
async def health_check():
    """Health check pour NestJS."""
    return {"status": "ok", "service": "fastapi-ia"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host=HOST, port=PORT, reload=True)