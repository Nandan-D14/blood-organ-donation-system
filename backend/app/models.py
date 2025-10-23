from sqlalchemy import Column, Integer, String, DateTime, Date, Text, Enum, TIMESTAMP, CHAR
from sqlalchemy.sql import func
from sqlalchemy.dialects.mysql import CHAR
import uuid
from backend.app.db.session import Base

class RegTeam(Base):
    __tablename__ = "regteam"
    team_id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(100), nullable=False)

class Donor(Base):
    __tablename__ = "donor"
    donor_id = Column(Integer, primary_key=True, autoincrement=True)
    team_id = Column(Integer, nullable=False)
    age = Column(Integer)
    gender = Column(String(10))
    blood_group = Column(CHAR(3))
    disease = Column(String(255))
    contact = Column(String(32), unique=True)
    address = Column(String(255))
    created_at = Column(TIMESTAMP, nullable=False, server_default=func.current_timestamp())
    updated_at = Column(TIMESTAMP, nullable=False, server_default=func.current_timestamp(), onupdate=func.current_timestamp())
    deleted_at = Column(TIMESTAMP, nullable=True)
    uuid = Column(CHAR(36), nullable=False, unique=True, default=lambda: str(uuid.uuid4()))

class Patient(Base):
    __tablename__ = "patient"
    patient_id = Column(Integer, primary_key=True, autoincrement=True)
    team_id = Column(Integer, nullable=False)
    age = Column(Integer)
    gender = Column(String(10))
    blood_group = Column(CHAR(3))
    date_of_intake = Column(Date)
    contact = Column(String(32))
    address = Column(String(255))
    created_at = Column(TIMESTAMP, nullable=False, server_default=func.current_timestamp())
    updated_at = Column(TIMESTAMP, nullable=False, server_default=func.current_timestamp(), onupdate=func.current_timestamp())
    deleted_at = Column(TIMESTAMP, nullable=True)
    uuid = Column(CHAR(36), nullable=False, unique=True, default=lambda: str(uuid.uuid4()))

class BloodBank(Base):
    __tablename__ = "bloodbank"
    blood_bank_id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    location = Column(String(100))
    analyst_id = Column(Integer)

class OrganBank(Base):
    __tablename__ = "organbank"
    organ_bank_id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(100), nullable=False)
    location = Column(String(100))
    manager_id = Column(Integer)

class Blood(Base):
    __tablename__ = "blood"
    blood_id = Column(Integer, primary_key=True, autoincrement=True)
    blood_group = Column(CHAR(3), nullable=False)
    quantity = Column(Integer, nullable=False)
    collected_date = Column(DateTime, nullable=False)
    stored_in_bank_id = Column(Integer)

class Organ(Base):
    __tablename__ = "organ"
    organ_id = Column(Integer, primary_key=True, autoincrement=True)
    organ_type = Column(String(50), nullable=False)
    condition_descr = Column(Text)
    availability_status = Column(Enum('Available','Allocated','Used','Discarded'), nullable=False, default='Available')
    stored_in_bank_id = Column(Integer)

class DonationRecord(Base):
    __tablename__ = "donation_record"
    donation_id = Column(Integer, primary_key=True, autoincrement=True)
    donor_id = Column(Integer, nullable=False)
    patient_id = Column(Integer)
    blood_id = Column(Integer)
    organ_id = Column(Integer)
    donation_date = Column(DateTime, nullable=False, server_default=func.current_timestamp())
    donation_type = Column(Enum('blood','organ'), nullable=False)
    address = Column(String(255))
    blood_bank_id = Column(Integer)
    organ_bank_id = Column(Integer)
    created_by = Column(String(100))
    notes = Column(Text)
