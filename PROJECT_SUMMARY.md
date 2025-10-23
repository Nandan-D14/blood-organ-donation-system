# Blood & Organ Donation System - Project Summary

## Overview
Full-stack web application for managing blood and organ donations with React frontend and FastAPI backend connected to MySQL database.

## Directory Structure

```
blood-organ-donation-system/
├── backend/                          # FastAPI Backend
│   ├── app/
│   │   ├── core/
│   │   │   └── config.py            # App configuration & settings
│   │   ├── db/
│   │   │   └── session.py           # Database connection & session
│   │   ├── __init__.py
│   │   ├── main.py                  # FastAPI app & API routes
│   │   ├── models.py                # SQLAlchemy database models
│   │   └── schemas.py               # Pydantic validation schemas
│   ├── .env.example                 # Environment variables template
│   ├── README.md                    # Backend documentation
│   └── requirements.txt             # Python dependencies
│
├── frontend/                         # React Frontend
│   ├── public/
│   │   └── index.html               # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── Donors.js            # Donors management component
│   │   │   ├── Patients.js          # Patients management component
│   │   │   ├── Donations.js         # Donations recording component
│   │   │   └── MatchingDonors.js    # Matching donors finder component
│   │   ├── api.js                   # Axios API client
│   │   ├── App.js                   # Main application component
│   │   ├── index.js                 # React entry point
│   │   └── index.css                # Tailwind CSS imports
│   ├── .env                         # Frontend environment variables
│   ├── package.json                 # Node dependencies
│   ├── postcss.config.js            # PostCSS configuration
│   ├── README.md                    # Frontend documentation
│   └── tailwind.config.js           # Tailwind CSS configuration
│
├── blood_organs_donation_DMBS.sql   # Database schema with triggers
├── sample_data.sql                  # Sample data for testing
├── ER-diagram.pdf                   # Database ER diagram
├── mini_project_schema.pdf          # Project schema documentation
├── README.md                        # Main project documentation
├── setup.bat                        # Automated setup script (Windows)
├── start-backend.bat                # Backend startup script
└── start-frontend.bat               # Frontend startup script
```

## Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **PyMySQL** - MySQL database driver
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Create React App** - Build tooling

### Database
- **MySQL 8.0+** - Relational database

## Features Implemented

### Backend API Endpoints

#### Donors
- `GET /donors` - List all active donors
- `POST /donor` - Create new donor
- `GET /donor/{donor_id}` - Get specific donor

#### Patients
- `GET /patients` - List all active patients
- `POST /patient` - Create new patient
- `GET /patient/{patient_id}` - Get specific patient

#### Blood Management
- `GET /blood` - List blood records
- `POST /blood` - Create blood record

#### Organ Management
- `GET /organs` - List organ records
- `POST /organ` - Create organ record

#### Donations
- `POST /donation` - Record donation (blood or organ)
- `GET /donations` - List all donations

#### Matching System
- `GET /matching-donors/{patient_id}` - Find donors with matching blood group (uses stored procedure)

#### Utilities
- `GET /teams` - List registration teams
- `GET /bloodbanks` - List blood banks
- `GET /organbanks` - List organ banks

### Frontend Features

#### 1. Donors Management
- Add new donors with form validation
- View all donors in table format
- Filter donors by blood group
- Display donor details (age, gender, blood group, contact, disease)

#### 2. Patients Management
- Add new patients with form validation
- View all patients in table format
- Filter patients by blood group
- Display patient details (age, gender, blood group, contact, date of intake)

#### 3. Donations Recording
- Toggle between blood and organ donation types
- Create blood records (blood group, quantity, collection date, blood bank)
- Create organ records (organ type, condition, availability status, organ bank)
- Record donations linking donor, blood/organ, and optionally patient
- Select from existing donors, patients, blood/organ records

#### 4. Matching Donors
- Select patient from dropdown
- View patient details (ID, blood group, age, gender)
- Find all donors with matching blood group
- Display matching results in table format
- Uses stored procedure `find_matching_donors`

### UI/UX Features
- Responsive design with Tailwind CSS
- Tab-based navigation
- Color-coded blood groups
- Form validation
- Loading states
- Error handling with user-friendly messages
- Clean, modern interface

## Database Schema

### Main Tables
- `donor` - Donor information
- `patient` - Patient information
- `blood` - Blood inventory records
- `organ` - Organ inventory records
- `donation_record` - Donation transactions
- `bloodbank` - Blood bank locations
- `organbank` - Organ bank locations
- `regteam` - Registration teams
- `hospital` - Hospital information
- `analyst` - Blood bank analysts
- `manager` - Organ bank managers

### Features
- Soft deletes (deleted_at column)
- UUID for unique identification
- Audit logging with triggers
- Foreign key constraints
- Indexes for performance
- Blood group validation

## Setup Instructions

### Quick Setup (Windows)
```bash
# Run automated setup
setup.bat

# Import database
mysql -u root -p < blood_organs_donation_DMBS.sql

# Import sample data (optional)
mysql -u root -p < sample_data.sql

# Update backend/.env with your database credentials

# Start backend (in one terminal)
start-backend.bat

# Start frontend (in another terminal)
start-frontend.bat
```

### Manual Setup

#### 1. Database
```bash
mysql -u root -p < blood_organs_donation_DMBS.sql
mysql -u root -p < sample_data.sql
```

#### 2. Backend
```bash
cd backend
pip install -r requirements.txt
copy .env.example .env
# Edit .env with database credentials
uvicorn backend.app.main:app --reload
```

#### 3. Frontend
```bash
cd frontend
npm install
npm start
```

## Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Alternative API Docs**: http://localhost:8000/redoc

## Configuration

### Backend (.env)
```
DATABASE_URL=mysql+pymysql://root:password@localhost:3306/blood_organs_donation
BACKEND_CORS_ORIGINS=["http://localhost:3000","http://localhost:5173"]
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000
```

## Key Implementation Details

### Backend
- CORS middleware configured for frontend access
- SQLAlchemy models match database schema
- Pydantic schemas for request/response validation
- Error handling with HTTPException
- Database session management with dependency injection
- Soft delete implementation (deleted_at filter)

### Frontend
- Component-based architecture
- Centralized API client (api.js)
- State management with React hooks
- Form handling with controlled components
- Responsive grid layouts
- Tailwind utility classes for styling

## Testing the Application

1. **Add Sample Data**: Run `sample_data.sql` to populate database
2. **Add Donor**: Navigate to Donors tab, fill form, submit
3. **Add Patient**: Navigate to Patients tab, fill form, submit
4. **Create Blood Record**: Go to Donations tab, select Blood, create record
5. **Record Donation**: Link donor with blood record
6. **Find Matches**: Go to Matching Donors, select patient, find matches

## API Documentation

FastAPI automatically generates interactive API documentation:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Error Handling

### Backend
- Database connection errors
- Validation errors (Pydantic)
- Foreign key constraint violations
- Duplicate entry errors

### Frontend
- API request failures
- Form validation
- Empty state handling
- Loading states

## Security Considerations

- CORS configured for specific origins
- SQL injection prevention (SQLAlchemy ORM)
- Input validation (Pydantic schemas)
- Environment variables for sensitive data

## Future Enhancements

- User authentication & authorization
- Advanced search and filtering
- Donation history tracking
- Email notifications
- Report generation
- Dashboard with statistics
- Blood/organ inventory management
- Appointment scheduling
- Mobile responsive improvements

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check MySQL is running
   - Verify credentials in .env
   - Ensure database exists

2. **CORS Error**
   - Check BACKEND_CORS_ORIGINS in backend/.env
   - Verify frontend URL matches

3. **Module Not Found**
   - Install dependencies: `pip install -r requirements.txt`
   - Install npm packages: `npm install`

4. **Port Already in Use**
   - Backend: Use different port `--port 8001`
   - Frontend: Set PORT=3001 in .env

## License
MIT License

## Contact
For issues or questions, please refer to the documentation or create an issue in the repository.
