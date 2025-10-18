Backend (Django + Celery)

Quickstart:

1. python -m venv .venv && source .venv/bin/activate
2. pip install -r requirements.txt
3. python manage.py migrate
4. python manage.py runserver 0.0.0.0:8000
5. In another shell: celery -A server worker -l info

Endpoints:
- GET /api/health
- GET /api/workers?user_id=1
- POST /api/jobs/video { prompt, duration }
