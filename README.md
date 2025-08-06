# Task Manager App

### Stack Used
- React Native (TypeScript)
- FastAPI (Python)
- OpenAPI for backend documentation

### Features
- Display a list of tasks
- Call FastAPI backend from mobile
- OpenAPI docs available at `/docs`

### How to Run
1. `cd backend && uvicorn main:app --reload`
2. `cd mobile && npm start`
3. Ensure both are on the same local network

### Future Work
- Add create/update/delete tasks
- Persist tasks using SQLite
- Deploy backend to cloud
