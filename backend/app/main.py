from fastapi import FastAPI

app = FastAPI(
    title="KubeTask API",
    description="Backend API for the KubeTask platform",
    version="1.0.0",
)


@app.get("/api")
def root():
    return {
        "application": "KubeTask",
        "version": "1.0.0",
        "status": "running",
    }