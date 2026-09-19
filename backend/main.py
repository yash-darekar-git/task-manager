from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import conn
import models

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Task Manager API is running"}


@app.post("/tasks")
def create_task(title: str):
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO tasks (title) VALUES (%s) RETURNING id, title, completed",
        (title,)
    )

    task = cursor.fetchone()
    conn.commit()
    cursor.close()

    return {
        "id": task[0],
        "title": task[1],
        "completed": task[2]
    }

@app.get("/tasks")
def get_tasks():
    cursor = conn.cursor()

    cursor.execute(
        "SELECT id, title, completed FROM tasks ORDER BY id"
    )

    tasks = cursor.fetchall()
    cursor.close()

    return [
        {
            "id": task[0],
            "title": task[1],
            "completed": task[2]
        }
        for task in tasks
    ]

@app.put("/tasks/{task_id}")
def update_task(task_id: int, completed: bool):
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE tasks SET completed = %s WHERE id = %s RETURNING id, title, completed",
        (completed, task_id)
    )

    task = cursor.fetchone()
    conn.commit()
    cursor.close()

    if task is None:
        return {"error": "Task not found"}

    return {
        "id": task[0],
        "title": task[1],
        "completed": task[2]
    }

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM tasks WHERE id = %s RETURNING id",
        (task_id,)
    )

    task = cursor.fetchone()
    conn.commit()
    cursor.close()

    if task is None:
        return {"error": "Task not found"}

    return {"message": "Task deleted successfully"}