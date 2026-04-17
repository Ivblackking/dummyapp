# Dummy App

Stack:
- backend: FastAPI + PostgreSQL
- frontend: React + TypeScript + Vite + Tailwind

Run:
- `docker-compose -f docker-compose.yml up --build`

Frontend pages:
- `/` Retrieve preview from DummyJSON and import users/posts into DB.
- `/manage` View, sort, create, edit, and delete users/posts.