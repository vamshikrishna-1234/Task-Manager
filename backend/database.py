from models import tasks

def get_task(task_id: int):
    return tasks.get(task_id)

def delete_task(task_id: int):
    return tasks.pop(task_id, None)
