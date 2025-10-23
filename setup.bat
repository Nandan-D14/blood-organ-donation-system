@echo off
echo ========================================
echo Blood & Organ Donation System Setup
echo ========================================
echo.

echo Step 1: Setting up Backend...
cd backend
echo Creating .env file...
if not exist .env copy .env.example .env
echo Installing Python dependencies...
pip install -r requirements.txt
cd ..
echo.

echo Step 2: Setting up Frontend...
cd frontend
echo Installing Node dependencies...
call npm install
cd ..
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Import database: mysql -u root -p ^< blood_organs_donation_DMBS.sql
echo 2. Update backend/.env with your database credentials
echo 3. Start backend: cd backend ^&^& uvicorn backend.app.main:app --reload
echo 4. Start frontend: cd frontend ^&^& npm start
echo.
pause
