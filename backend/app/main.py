from fastapi import FastAPI

from app.routers import tasks


app = FastAPI(
    title="KubeTask API",
    description="Backend API for the KubeTask platform",
    version="1.0.0",
)


app.include_router(tasks.router)


@app.get("/api")
def root():
    return {
        "application": "KubeTask",
        "version": "1.0.0",
        "status": "running",
    }