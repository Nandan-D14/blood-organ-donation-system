# Quick Start Guide - Blood & Organ Donation System

## Prerequisites Checklist
- [ ] Python 3.8+ installed
- [ ] Node.js 16+ installed
- [ ] MySQL 8.0+ installed and running
- [ ] Git (optional)

## Step-by-Step Setup (5 minutes)

### Step 1: Database Setup (2 minutes)

```bash
# Open MySQL command line
mysql -u root -p

# Import the database schema
source blood_organs_donation_DMBS.sql

# Import sample data (optional but recommended)
source sample_data.sql

# Exit MySQL
exit
```

**Alternative (if source command doesn't work):**
```bash
mysql -u root -p < blood_organs_donation_DMBS.sql
mysql -u root -p < sample_data.sql
```

### Step 2: Backend Setup (2 minutes)

```bash
# Navigate to backend folder
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Create environment file
copy .env.example .env    # Windows
# cp .env.example .env    # Mac/Linux

# Edit .env file - Update with YOUR MySQL password
# DATABASE_URL=mysql+pymysql://root:YOUR_PASSWORD@localhost:3306/blood_organs_donation
```

**Open .env in notepad and change YOUR_PASSWORD to your actual MySQL password**

### Step 3: Frontend Setup (1 minute)

```bash
# Navigate to frontend folder (from project root)
cd frontend

# Install Node dependencies
npm install
```

## Running the Application

### Option 1: Using Batch Files (Windows - Easiest)

**Terminal 1 - Backend:**
```bash
start-backend.bat
```

**Terminal 2 - Frontend:**
```bash
start-frontend.bat
```

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
uvicorn backend.app.main:app --reload
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## Access the Application

1. **Frontend**: Open browser to http://localhost:3000
2. **Backend API**: http://localhost:8000
3. **API Docs**: http://localhost:8000/docs

## First Time Usage

### 1. Verify Sample Data Loaded
- Go to **Donors** tab - You should see 5 sample donors
- Go to **Patients** tab - You should see 3 sample patients

### 2. Add Your First Donor
1. Click **Donors** tab
2. Fill in the form:
   - Team: Select "Registration Team 1"
   - Age: 25
   - Gender: Male
   - Blood Group: O+
   - Contact: 555-1234
   - Address: 123 Test Street
3. Click **Add Donor**
4. See your donor appear in the list below

### 3. Add Your First Patient
1. Click **Patients** tab
2. Fill in the form:
   - Team: Select "Registration Team 1"
   - Age: 30
   - Gender: Female
   - Blood Group: O+
   - Date of Intake: Select today's date
   - Contact: 555-5678
   - Address: 456 Test Avenue
3. Click **Add Patient**

### 4. Record a Blood Donation
1. Click **Donations** tab
2. Make sure **Blood Donation** is selected
3. **First, create a blood record:**
   - Blood Group: O+
   - Quantity: 450
   - Collected Date: Select date and time
   - Blood Bank: Select "City Blood Bank"
   - Click **Create Blood Record**
4. **Then, record the donation:**
   - Donor: Select a donor from dropdown
   - Patient: (Optional) Select a patient
   - Blood Record: Select the blood record you just created
   - Blood Bank: Select "City Blood Bank"
   - Address: Donation center address
   - Notes: Any additional notes
   - Click **Record Donation**

### 5. Find Matching Donors
1. Click **Matching Donors** tab
2. Select a patient from dropdown
3. Click **Find Matches**
4. See all donors with matching blood group

## Common Tasks

### Filter Donors by Blood Group
1. Go to **Donors** tab
2. Use the "Filter by Blood Group" dropdown
3. Select a blood group (e.g., O+)
4. Table updates to show only matching donors

### Filter Patients by Blood Group
1. Go to **Patients** tab
2. Use the "Filter by Blood Group" dropdown
3. Select a blood group
4. Table updates to show only matching patients

### Record an Organ Donation
1. Go to **Donations** tab
2. Click **Organ Donation** button
3. Create an organ record first:
   - Organ Type: Kidney
   - Availability Status: Available
   - Organ Bank: Select one
   - Condition Description: Good condition
   - Click **Create Organ Record**
4. Record the donation:
   - Select donor
   - Select the organ record
   - Fill other details
   - Click **Record Donation**

## Troubleshooting

### Backend won't start
**Error: "Can't connect to MySQL server"**
- Solution: Make sure MySQL is running
- Check: Open MySQL Workbench or run `mysql -u root -p`

**Error: "Access denied for user"**
- Solution: Check password in backend/.env file
- Make sure: DATABASE_URL has correct password

### Frontend won't start
**Error: "Port 3000 is already in use"**
- Solution: Close other apps using port 3000
- Or: Set different port in frontend/.env: `PORT=3001`

**Error: "npm command not found"**
- Solution: Install Node.js from https://nodejs.org/

### API Connection Error
**Error: "Network Error" in browser console**
- Solution: Make sure backend is running (http://localhost:8000)
- Check: Backend terminal should show "Uvicorn running on..."

### No data showing
**Empty tables in frontend**
- Solution: Import sample_data.sql
- Run: `mysql -u root -p < sample_data.sql`

## Stopping the Application

### Windows
- Press `Ctrl + C` in each terminal window
- Or close the terminal windows

### Mac/Linux
- Press `Ctrl + C` in each terminal

## Next Steps

1. **Explore API Documentation**: http://localhost:8000/docs
2. **Read Full Documentation**: See README.md
3. **Check Project Structure**: See PROJECT_SUMMARY.md
4. **Customize**: Modify code to fit your needs

## Support

If you encounter issues:
1. Check the Troubleshooting section above
2. Review error messages in terminal
3. Check browser console (F12) for frontend errors
4. Verify all prerequisites are installed

## Tips

- Keep both terminals open while using the app
- Backend terminal shows API requests
- Frontend terminal shows compilation status
- Use Chrome DevTools (F12) to debug frontend issues
- Use http://localhost:8000/docs to test API directly

## Quick Reference

| Component | URL | Purpose |
|-----------|-----|---------|
| Frontend | http://localhost:3000 | Main application UI |
| Backend | http://localhost:8000 | API server |
| API Docs | http://localhost:8000/docs | Interactive API documentation |
| Database | localhost:3306 | MySQL database |

## File Locations

- **Backend Config**: `backend/.env`
- **Frontend Config**: `frontend/.env`
- **Database Schema**: `blood_organs_donation_DMBS.sql`
- **Sample Data**: `sample_data.sql`

---

**Ready to start? Run the setup commands above and you'll be up and running in 5 minutes!**
