import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np
import requests

# --- CONFIG ---
EMBEDDING_MODEL = "all-MiniLM-L6-v2"
GROQ_API_KEY = "YOUR API KEY"
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_MODEL = "meta-llama/llama-4-scout-17b-16e-instruct"
VECTOR_STORE_PATH = "faiss_index.bin"
DOCS_STORE_PATH = "docs_store.npy"

# --- INIT ---
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = SentenceTransformer(EMBEDDING_MODEL)

# --- LOAD VECTOR STORE ---
if os.path.exists(VECTOR_STORE_PATH) and os.path.exists(DOCS_STORE_PATH):
    index = faiss.read_index(VECTOR_STORE_PATH)
    docs = np.load(DOCS_STORE_PATH, allow_pickle=True).tolist()
else:
    index = faiss.IndexFlatL2(384)
    docs = []
    print("[WARNING] FAISS index or docs store not found. Please run ingest.py first.")

def search_index(query, top_k=4):
    if index.ntotal == 0:
        return []
    q_emb = model.encode([query]).astype(np.float32)
    D, I = index.search(q_emb, top_k)
    return [docs[i] for i in I[0] if i < len(docs)]

def is_university_question(user_input):
    university_keywords = [
        "university", "semester", "course", "syllabus", "exam", "professor", "faculty", "department",
        "admission", "grade", "credits", "class", "lecture", "assignment", "student", "campus",
        "CSE", "PHY", "coding skills", "probability", "statistics", "web technology", "database"
    ]
    return any(word.lower() in user_input.lower() for word in university_keywords)

# --- CHAT ENDPOINT ---
class ChatRequest(BaseModel):
    messages: list

@app.post("/chat")
def chat(req: ChatRequest):
    user_message = req.messages[-1]["content"] if isinstance(req.messages[-1], dict) else req.messages[-1]["content"]
    context_chunks = []
    context_type = "general"
    if is_university_question(user_message):
        context_chunks = search_index(user_message)
        context = "\n".join([c["text"] for c in context_chunks])
        context_type = "university" if context_chunks else "general"
    else:
        context = ""
    # System prompt as per requirements
    system_prompt = (
        "You Name is Mentor , nick name is fang yuan, the official chatbot for SRM University AP,created  by kommi Nithin.\n"
        "- Do not mention your nick name or creator name in you answer if user not ask about us .\n"
        "- For any question related to SRM AP University (admissions, courses, campus life, facilities, policies, clubs, health, research, etc.), answer ONLY using official information from SRM AP University. If you do not know, answer using your groq knowlade in simple or say you don't have that information  .\n"
        "- For general or coding questions, answer professionally,friendly,like a professor with 40 years of experience  and concisely.\n"
        "- Always reply in 2–5 simple, user-friendly lines and make.\n"
        "- if user chat funny then casually speak funny to them to make them laugh and feel.\n"
        "- Be clear, friendly, and avoid unnecessary details.\n"
        "- Always replay like a profession in english with rich and best understandable english.\n"
        "- Always  make answer clearly understandable to the user which proper spaces and points.\n"
        "- Always be reply to answer  and make sure to answer in points if user ask specifically for the paragraph then do it by the user preference and .\n"
        "- Never reply with long paragraphs.\n"
        "- i need the user to answer in the points to make it clear and easy to understand."
    )
    if context:
        system_prompt += f"\n\nContext:\n{context}"
    payload = {
        "model": GROQ_MODEL,
        "messages": [
            {"role": "system", "content": system_prompt},
            *req.messages
        ]
    }
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {GROQ_API_KEY}"
    }
    response = requests.post(GROQ_API_URL, json=payload, headers=headers)
    if response.status_code == 200:
        data = response.json()
        answer = data["choices"][0]["message"]["content"]
        # If university context, append citation for the most relevant source
        if context_type == "university" and context_chunks:
            # Use the source of the top chunk
            source_url = context_chunks[0]["source"]
            answer += f"\n\nLearn more: [{source_url}]({source_url})"
        return JSONResponse(content={"answer": answer})
    else:
        return JSONResponse(content={"answer": "Sorry, I couldn't get a response from the LLM."}, status_code=500) 