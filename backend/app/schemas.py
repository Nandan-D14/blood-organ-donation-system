from pydantic import BaseModel
from typing import Optional
from datetime import datetime, date

class DonorBase(BaseModel):
    team_id: int
    age: Optional[int] = None
    gender: Optional[str] = None
    blood_group: Optional[str] = None
    disease: Optional[str] = None
    contact: Optional[str] = None
    address: Optional[str] = None

class DonorCreate(DonorBase):
    pass

class DonorResponse(DonorBase):
    donor_id: int
    uuid: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class PatientBase(BaseModel):
    team_id: int
    age: Optional[int] = None
    gender: Optional[str] = None
    blood_group: Optional[str] = None
    date_of_intake: Optional[date] = None
    contact: Optional[str] = None
    address: Optional[str] = None

class PatientCreate(PatientBase):
    pass

class PatientResponse(PatientBase):
    patient_id: int
    uuid: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class BloodCreate(BaseModel):
    blood_group: str
    quantity: int
    collected_date: datetime
    stored_in_bank_id: Optional[int] = None

class BloodResponse(BloodCreate):
    blood_id: int
    
    class Config:
        from_attributes = True

class OrganCreate(BaseModel):
    organ_type: str
    condition_descr: Optional[str] = None
    availability_status: str = "Available"
    stored_in_bank_id: Optional[int] = None

class OrganResponse(OrganCreate):
    organ_id: int
    
    class Config:
        from_attributes = True

class DonationCreate(BaseModel):
    donor_id: int
    patient_id: Optional[int] = None
    donation_type: str
    blood_id: Optional[int] = None
    organ_id: Optional[int] = None
    address: Optional[str] = None
    blood_bank_id: Optional[int] = None
    organ_bank_id: Optional[int] = None
    notes: Optional[str] = None

class DonationResponse(DonationCreate):
    donation_id: int
    donation_date: datetime
    created_by: Optional[str] = None
    
    class Config:
        from_attributes = True
