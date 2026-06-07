from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

from rag.pdf_loader import load_pdf
from rag.vector_store import create_vector_store
from rag.qa_chain import ask_question

# Create FastAPI app FIRST
app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home Route
@app.get("/")
def home():

    return {
        "message": "AI Personal Finance Advisor API"
    }

# Upload PDF Route
@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    file_path = f"temp_{file.filename}"

    with open(file_path, "wb") as f:
        f.write(await file.read())

    documents = load_pdf(file_path)

    create_vector_store(documents)

    return {
        "message": "PDF uploaded successfully"
    }

# Ask Questions Route
@app.get("/ask")
def ask(query: str):

    response = ask_question(query)

    return {
        "response": response
    }