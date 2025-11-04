from fastapi import FastAPI
from agent import start_sending, stop_sending
from fastapi.middleware.cors import CORSMiddleware
import threading
import config

app = FastAPI()
thread = None
origins = [
    "http://localhost:5173",  
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,      
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.on_event("startup")
def on_startup():
    global thread
    thread = threading.Thread(target=start_sending, daemon=True)
    thread.start()

@app.on_event("shutdown")
def on_shutdown():
    stop_sending()

@app.get("/")
def root():
    return {"status": "Agent running", "token_set": bool(config.AUTH_TOKEN)}

@app.post("/set_token")
def set_token(data: dict):
    """Frontend calls this to set auth token."""
    token = data.get("token")
    if not token:
        return {"error": "Token missing"}
    config.AUTH_TOKEN = token
    return {"message": "Token updated successfully", "token_set": True}
