from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.database import engine, Base
from app.routers import cats, swipes, matches


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    await engine.dispose()


app = FastAPI(
    title="🐱 Cat Dating App API",
    description="Find the purrfect match for your feline friend!",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:80", "http://localhost"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(cats.router, prefix="/cats", tags=["cats"])
app.include_router(swipes.router, prefix="/swipes", tags=["swipes"])
app.include_router(matches.router, prefix="/matches", tags=["matches"])


@app.get("/health", tags=["health"])
async def health_check():
    return {
        "status": "healthy",
        "service": "cat-dating-api",
        "version": "1.0.0",
        "message": "Purring along nicely 🐾",
    }


@app.get("/", tags=["root"])
async def root():
    return {
        "message": "Welcome to the Cat Dating API 🐱💕",
        "docs": "/docs",
        "health": "/health",
    }