# Autocaptioning Tool

A Django web app that automatically generates captions and transcriptions.

> **Status:** 🚧 Under active development. Features, structure and setup steps may change.

## Tech stack

- Python
- Django
- HTML / CSS / JavaScript

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/keghnenteray-hash/autocaptioning_tool.git
cd autocaptioning_tool
```

### 2. Create and activate a virtual environment

```bash
python -m venv env
source env/bin/activate      # macOS / Linux
env\Scripts\activate         # Windows
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `DJANGO_SECRET_KEY` | Secret key for your Django instance. Keep it private. |
| `DJANGO_DEBUG` | `True` for local development, `False` in production. |
| `DJANGO_ALLOWED_HOSTS` | Comma-separated list of allowed hosts, e.g. `127.0.0.1,localhost`. |

Generate a new secret key with:

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

### 5. Set up the database

The SQLite database is created locally and is not stored in the repository.

```bash
python manage.py migrate
```

### 6. Run the development server

```bash
python manage.py runserver
```

Then open http://127.0.0.1:8000 in your browser.

## Project structure

```
caption/       Main app: captioning logic, views, models and templates
main/          Django project settings and URL configuration
static/        CSS and JavaScript
manage.py      Django management script
```

## Security notes

- Never commit `.env` or `db.sqlite3`. Both are listed in `.gitignore`.
- Set `DJANGO_DEBUG=False` and use a fresh secret key in production.

## Roadmap

- [ ] Improve transcription accuracy
- [ ] Add more documentation
- [ ] Add tests
- [ ] Prepare for deployment

## License

No license has been chosen yet.
