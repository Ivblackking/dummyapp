# Dummy App

Stack:
- backend: FastAPI + PostgreSQL
- frontend: React + TypeScript + Vite + Tailwind

Run:
- `docker-compose -f docker-compose.yml up --build`

Run tests:

- Open bash shell:
  ```
  docker-compose exec backend bash
  ```
- Then inside the container, run:
  ```
  pytest -v
  ```

Backend docs:
- `http://localhost:8000/docs`

Frontend pages:
- `http://localhost:5000/` Retrieve preview from DummyJSON and import users/posts into DB.
- `http://localhost:5000/manage` View, sort, create, edit, and delete users/posts.