from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

PROBLEMS = [
    {"id": 1, "title": "Two Sum", "difficulty": "Easy", "description": "Find two numbers that add up to a specific target."},
    {"id": 2, "title": "Reverse Linked List", "difficulty": "Medium", "description": "Reverse a singly linked list."}
]

class Submission(BaseModel):
    problem_id: int
    code: str
    language: str

@app.get("/problems")
def get_problems():
    return PROBLEMS

@app.get("/problem/{problem_id}")
def get_problem(problem_id: int):
    problem = next((p for p in PROBLEMS if p["id"] == problem_id), None)
    if not problem:
        raise HTTPException(status_code=404, detail="Problem not found")
    return problem

@app.post("/submit")
def submit_code(submission: Submission):
    return {
        "status": "Evaluated",
        "feedback": "Your solution looks optimal for standard cases.",
        "time_complexity": "O(N)",
        "space_complexity": "O(1)",
        "suggestions": "Consider handling empty or single-element inputs as edge cases."
    }