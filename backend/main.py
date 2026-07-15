from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from routers import dashboard, inventory, locations, exports

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifecycle — runs on startup and shutdown."""
    # On startup: import models to register them (useful for dev)
    import db.models  # noqa: F401
    print("🚀 Orion API started successfully")
    yield
    # On shutdown
    from db.database import engine
    await engine.dispose()
    print("🛑 Orion API shut down")


app = FastAPI(
    title="Orion Global Inventory API",
    version="1.0.0",
    lifespan=lifespan,
)

# Configure CORS for Next.js frontend (local dev + Docker)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://frontend:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(dashboard.router)
app.include_router(inventory.router)
app.include_router(locations.router)
app.include_router(exports.router)


@app.get("/")
async def root():
    return {
        "message": "Welcome to the Orion Global Inventory API. Visit /docs for the API documentation."
    }
