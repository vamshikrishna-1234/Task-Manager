from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from models import Task
from schemas import TaskCreate, TaskOut
from database import tasks, get_task, delete_task

app = FastAPI()

# Allow frontend to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/tasks", response_model=List[TaskOut])
def get_tasks():
    return list(tasks.values())

@app.post("/tasks", response_model=TaskOut)
def create_task(task: TaskCreate):
    return Task.create(task)

@app.delete("/tasks/{task_id}", status_code=204)
def delete_task_by_id(task_id: int):
    if not delete_task(task_id):
        raise HTTPException(status_code=404, detail="Task not found")
