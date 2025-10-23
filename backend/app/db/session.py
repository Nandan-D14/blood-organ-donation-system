from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from sqlalchemy.engine import URL

# Create database URL with individual components to handle special characters
database_url = URL.create(
    drivername="mysql+pymysql",
    username="root",
    password="NandanD14@SQL",
    host="localhost",
    port=3306,
    database="blood_organs_donation"
)

engine = create_engine(database_url, pool_pre_ping=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
