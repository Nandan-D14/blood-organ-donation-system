# Blood & Organ Donation System - Backend

FastAPI backend with MySQL database for blood and organ donation management.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Configure database:
```bash
# Copy example env file
copy .env.example .env

# Edit .env with your MySQL credentials
DATABASE_URL=mysql+pymysql://root:your_password@localhost:3306/blood_organs_donation
```

3. Run the server:
```bash
uvicorn backend.app.main:app --reload
```

API will be available at: http://localhost:8000
API documentation: http://localhost:8000/docs

## Project Structure

```
backend/
├── app/
│   ├── core/
│   │   └── config.py       # Configuration settings
│   ├── db/
│   │   └── session.py      # Database session
│   ├── models.py           # SQLAlchemy models
│   ├── schemas.py          # Pydantic schemas
│   └── main.py             # FastAPI application
└── requirements.txt        # Python dependencies
```

## API Endpoints

- `GET /` - Root endpoint
- `GET /donors` - List donors
- `POST /donor` - Create donor
- `GET /patients` - List patients
- `POST /patient` - Create patient
- `POST /donation` - Record donation
- `GET /matching-donors/{patient_id}` - Find matching donors

Full API documentation available at `/docs` when server is running.
