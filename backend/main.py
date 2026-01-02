from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
import numpy as np

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

model = SentenceTransformer("all-MiniLM-L6-v2")

# Predefined sentences
sentences = [
    "The dog is playing in the park",
    "A puppy is running outside",
    "The cat is sleeping on the couch",
    "Python is a programming language",
    "Machine learning models need data",
    "I love coding in Python"
]

embeddings = model.encode(sentences)

def cosine_similarity(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

class QueryRequest(BaseModel):
    query: str

@app.post("/similarity")
def similarity(request: QueryRequest):
    query_embedding = model.encode(request.query)

    scores = []
    for i, sentence in enumerate(sentences):
        score = cosine_similarity(query_embedding, embeddings[i])
        scores.append({
            "sentence": sentence,
            "similarity": round(float(score), 3)
        })

    scores.sort(key=lambda x: x["similarity"], reverse=True)

    most_similar = scores[0]
    least_similar = scores[-1]

    # Observations logic
    animal_sentences = sentences[:3]
    programming_sentences = sentences[3:]
    if any(request.query.lower().find(word) != -1 for word in ["dog", "puppy", "cat"]):
        observation = "Animal-related sentences have higher semantic similarity."
    else:
        observation = "Programming-related sentences cluster together."

    return {
        "query": request.query,
        "most_similar": most_similar,
        "least_similar": least_similar,
        "observations": observation,
        "recommended_similarity_threshold": 0.7,
        "all_scores": scores
    }
