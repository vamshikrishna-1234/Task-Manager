from schemas import TaskCreate, TaskOut
from typing import Dict
from itertools import count

tasks: Dict[int, TaskOut] = {}
task_counter = count(1)

class Task:
    @staticmethod
    def create(task: TaskCreate) -> TaskOut:
        task_id = next(task_counter)
        task_obj = TaskOut(id=task_id, **task.dict())
        tasks[task_id] = task_obj
        return task_obj
