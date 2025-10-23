from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import text
from typing import List
import uuid
from backend.app.db.session import get_db
from backend.app import models, schemas
from backend.app.core.config import get_settings

settings = get_settings()

app = FastAPI(title="Blood & Organ Donation System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.backend_cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Blood & Organ Donation System API"}

# Donor endpoints
@app.get("/donors", response_model=List[schemas.DonorResponse])
def get_donors(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    donors = db.query(models.Donor).filter(models.Donor.deleted_at.is_(None)).offset(skip).limit(limit).all()
    return donors

@app.post("/donor", response_model=schemas.DonorResponse)
def create_donor(donor: schemas.DonorCreate, db: Session = Depends(get_db)):
    donor_data = donor.model_dump()
    donor_data['uuid'] = str(uuid.uuid4())
    db_donor = models.Donor(**donor_data)
    db.add(db_donor)
    try:
        db.commit()
        db.refresh(db_donor)
        return db_donor
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/donor/{donor_id}", response_model=schemas.DonorResponse)
def get_donor(donor_id: int, db: Session = Depends(get_db)):
    donor = db.query(models.Donor).filter(models.Donor.donor_id == donor_id, models.Donor.deleted_at.is_(None)).first()
    if not donor:
        raise HTTPException(status_code=404, detail="Donor not found")
    return donor

# Patient endpoints
@app.get("/patients", response_model=List[schemas.PatientResponse])
def get_patients(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    patients = db.query(models.Patient).filter(models.Patient.deleted_at.is_(None)).offset(skip).limit(limit).all()
    return patients

@app.post("/patient", response_model=schemas.PatientResponse)
def create_patient(patient: schemas.PatientCreate, db: Session = Depends(get_db)):
    patient_data = patient.model_dump()
    patient_data['uuid'] = str(uuid.uuid4())
    db_patient = models.Patient(**patient_data)
    db.add(db_patient)
    try:
        db.commit()
        db.refresh(db_patient)
        return db_patient
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/patient/{patient_id}", response_model=schemas.PatientResponse)
def get_patient(patient_id: int, db: Session = Depends(get_db)):
    patient = db.query(models.Patient).filter(models.Patient.patient_id == patient_id, models.Patient.deleted_at.is_(None)).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patient

# Blood endpoints
@app.get("/blood", response_model=List[schemas.BloodResponse])
def get_blood(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    blood = db.query(models.Blood).offset(skip).limit(limit).all()
    return blood

@app.post("/blood", response_model=schemas.BloodResponse)
def create_blood(blood: schemas.BloodCreate, db: Session = Depends(get_db)):
    db_blood = models.Blood(**blood.model_dump())
    db.add(db_blood)
    try:
        db.commit()
        db.refresh(db_blood)
        return db_blood
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

# Organ endpoints
@app.get("/organs", response_model=List[schemas.OrganResponse])
def get_organs(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    organs = db.query(models.Organ).offset(skip).limit(limit).all()
    return organs

@app.post("/organ", response_model=schemas.OrganResponse)
def create_organ(organ: schemas.OrganCreate, db: Session = Depends(get_db)):
    db_organ = models.Organ(**organ.model_dump())
    db.add(db_organ)
    try:
        db.commit()
        db.refresh(db_organ)
        return db_organ
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

# Donation endpoints
@app.post("/donation", response_model=schemas.DonationResponse)
def create_donation(donation: schemas.DonationCreate, db: Session = Depends(get_db)):
    if donation.donation_type == "blood" and not donation.blood_id:
        raise HTTPException(status_code=400, detail="blood_id required for blood donation")
    if donation.donation_type == "organ" and not donation.organ_id:
        raise HTTPException(status_code=400, detail="organ_id required for organ donation")
    
    db_donation = models.DonationRecord(**donation.model_dump())
    db.add(db_donation)
    try:
        db.commit()
        db.refresh(db_donation)
        return db_donation
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/donations", response_model=List[schemas.DonationResponse])
def get_donations(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    donations = db.query(models.DonationRecord).offset(skip).limit(limit).all()
    return donations

# Matching donors endpoint (calls stored procedure)
@app.get("/matching-donors/{patient_id}", response_model=List[schemas.DonorResponse])
def get_matching_donors(patient_id: int, db: Session = Depends(get_db)):
    try:
        from sqlalchemy import text
        result = db.execute(text("CALL find_matching_donors(:patient_id)"), {"patient_id": patient_id})
        donors = result.fetchall()
        return [schemas.DonorResponse.model_validate(dict(zip(result.keys(), donor))) for donor in donors]
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# Blood banks endpoint
@app.get("/bloodbanks")
def get_bloodbanks(db: Session = Depends(get_db)):
    banks = db.query(models.BloodBank).all()
    return [{"blood_bank_id": b.blood_bank_id, "name": b.name, "location": b.location} for b in banks]

# Organ banks endpoint
@app.get("/organbanks")
def get_organbanks(db: Session = Depends(get_db)):
    banks = db.query(models.OrganBank).all()
    return [{"organ_bank_id": b.organ_bank_id, "name": b.name, "location": b.location} for b in banks]

# Teams endpoint
@app.get("/teams")
def get_teams(db: Session = Depends(get_db)):
    teams = db.query(models.RegTeam).all()
    return [{"team_id": t.team_id, "name": t.name} for t in teams]
