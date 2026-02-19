# Coolify Demo (FastAPI + React + MySQL)

Basic full-stack app for deployment/testing:
- FastAPI backend in `main.py`
- React frontend in `frontend/`
- MySQL via Docker Compose

Services in Docker:
- Frontend: `http://localhost:8080`
- Backend API: `http://localhost:8000`
- MySQL: `localhost:3306`

## 1) Setup

Copy env values:

```bash
cp .env.example .env
```

## 2) Run with Docker (recommended)

Build and start all services:

```bash
docker-compose up -d --build
```

Check service status:

```bash
docker-compose ps
```

Stop all services:

```bash
docker-compose down
```

Stop and remove DB volume too:

```bash
docker-compose down -v
```

## 3) Smoke test

Health check:

```bash
curl http://localhost:8000/api/health
```

Create item:

```bash
curl -X POST http://localhost:8000/api/items \
	-H "Content-Type: application/json" \
	-d '{"name":"Hello from Docker"}'
```

List items:

```bash
curl http://localhost:8000/api/items
```

Open app UI:
- `http://localhost:8080`
- API docs: `http://localhost:8000/docs`

## 4) Local non-Docker development (optional)

Install backend dependencies:

```bash
uv sync
```

Install frontend dependencies:

```bash
cd frontend && npm install
```

Run DB only:

Start MySQL:

```bash
docker-compose up -d db
```

Start backend (from project root):

```bash
uv run uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Start frontend (in a second terminal):

```bash
cd frontend && npm run dev
```

Open:
- Frontend: http://localhost:5173
- API docs: http://localhost:8000/docs

## 5) Prepare push to GitHub

Initialize remote (replace with your repo URL):

```bash
git remote add origin https://github.com/<your-username>/coolify-demo.git
```

Create first commit:

```bash
git add .
git commit -m "Scaffold FastAPI + React + MySQL app with Docker"
```

Push:

```bash
git branch -M main
git push -u origin main
```

## 6) Endpoints

- `GET /api/health`
- `GET /api/items`
- `POST /api/items` with JSON body: `{ "name": "Example" }`

