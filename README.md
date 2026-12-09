# Blog App (Django + React)

A blog where users can register, log in, and write articles. Only the author can edit or delete their own article.

## Features
- Register and login (JWT authentication)
- Create, read, edit, and delete articles
- Only the author can edit or delete an article
- Everyone can read all articles

## Tech Stack
- Backend: Django, Django REST Framework, SimpleJWT
- Frontend: React (Vite), Axios, React Router
- Database: SQLite

## How to Run

### 1. Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
Runs at http://127.0.0.1:8000

### 2. Frontend (open a second terminal)
```bash
cd frontend
npm install
npm run dev
```
Runs at http://localhost:5173

## API Endpoints
| Method | URL | Purpose |
|---|---|---|
| POST | /api/register/ | Register |
| POST | /api/login/ | Login (returns JWT tokens) |
| GET | /api/articles/ | List articles |
| POST | /api/articles/ | Create article (login required) |
| GET | /api/articles/<id>/ | Article detail |
| PUT | /api/articles/<id>/ | Edit article (author only) |
| DELETE | /api/articles/<id>/ | Delete article (author only) |

## Author
Ayisha