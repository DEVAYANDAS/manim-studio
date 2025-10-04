from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Initialize the FastAPI app
app = FastAPI()

# --- CORS (Cross-Origin Resource Sharing) ---
# This is crucial for allowing your Next.js frontend (running on localhost:3000)
# to make requests to your FastAPI backend (running on localhost:8000).
origins = [
    "http://localhost",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Allows all methods (GET, POST, etc.)
    allow_headers=["*"], # Allows all headers
)


@app.get("/")
def read_root():
    """
    Root endpoint that returns a simple welcome message.
    This is the endpoint our Next.js app will call.
    """
    return {"message": "Hello from FastAPI!"}
