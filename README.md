# AgentHub AI — Landing Page

> Autonomous AI Voice Agents for Indian SMEs | Sub-800ms | 24/7 | No Downtime

## Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 15 (TypeScript) + Tailwind CSS + Framer Motion |
| Backend | FastAPI (Python) + SQLite |
| Icons | Lucide React |

---

## Getting Started

### Prerequisites
- Node.js ≥ 18
- Python ≥ 3.11
- npm

---

### Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

### Backend

```bash
cd backend

# Create virtual env (recommended)
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
# → http://localhost:8000
# → Swagger docs: http://localhost:8000/docs
```

---

## Environment Variables

### Frontend (`frontend/.env.local`)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (`backend/.env`)
Copy from `backend/.env.example` and adjust.

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | Health check |
| POST | `/api/contact` | Submit contact/demo request |
| POST | `/api/book-demo` | Book a demo slot |
| GET | `/api/leads` | List all leads (admin) |

Swagger UI: `http://localhost:8000/docs`

---

## Project Structure

```
voiceAgent/
├── frontend/           # Next.js TypeScript app
│   ├── app/
│   │   ├── components/ # All page sections
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── .env.local
└── backend/            # FastAPI Python app
    ├── main.py
    ├── models.py
    └── requirements.txt
```
