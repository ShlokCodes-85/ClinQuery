import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from db.database import engine, Base
from auth.router import router as auth_router
from reports.router import router as reports_router
from sharing.router import router as sharing_router
from query.router import router as query_router

# Initialize all database tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ClinQuery Backend",
    description="RAG-powered multilingual medical report interpreter API",
    version="1.0.0"
)

# Configure CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Routers
app.include_router(auth_router)
app.include_router(reports_router)
app.include_router(sharing_router)
app.include_router(query_router)

@app.get("/")
def read_root():
    return {"message": "ClinQuery API is running"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
