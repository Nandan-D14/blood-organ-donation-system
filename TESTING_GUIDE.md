# Blood & Organ Donation System - Testing Guide

## 🎯 **Current Status**
- ✅ **Backend**: Running on http://localhost:8000
- ✅ **Frontend**: Running on http://localhost:3001
- ✅ **API Documentation**: Available at http://localhost:8000/docs

## 🧪 **Step-by-Step Testing**

### 1. **Access the Application**
Open your browser and navigate to:
```
http://localhost:3001
```

### 2. **Test Backend API First**
Before testing the frontend, verify the backend is working:
```
http://localhost:8000/docs
```

### 3. **Add Sample Data (If Not Done)**
Run this in MySQL to add test data:
```sql
mysql -u root -p < sample_data.sql
```

## 📋 **Frontend Testing Scenarios**

### **Scenario 1: View Existing Data**
1. Go to **Donors** tab
2. You should see sample donors if you imported sample_data.sql
3. Try the blood group filter dropdown
4. Go to **Patients** tab and repeat

### **Scenario 2: Add a New Donor**
1. Click **Donors** tab
2. Fill out the form:
   - **Team**: Select "Registration Team 1"
   - **Age**: 25
   - **Gender**: Male
   - **Blood Group**: O+
   - **Contact**: 555-1234
   - **Address**: 123 Test Street
3. Click **Add Donor**
4. Verify the donor appears in the list below

### **Scenario 3: Add a New Patient**
1. Click **Patients** tab
2. Fill out the form:
   - **Team**: Select "Registration Team 1"
   - **Age**: 30
   - **Gender**: Female
   - **Blood Group**: O+
   - **Date of Intake**: Today's date
   - **Contact**: 555-5678
   - **Address**: 456 Test Avenue
3. Click **Add Patient**
4. Verify the patient appears in the list

### **Scenario 4: Record a Blood Donation**
1. Click **Donations** tab
2. Ensure **Blood Donation** is selected
3. **Create Blood Record First**:
   - Blood Group: O+
   - Quantity: 450
   - Collected Date: Select current date/time
   - Blood Bank: Select "City Blood Bank"
   - Click **Create Blood Record**
4. **Record the Donation**:
   - Donor: Select a donor from dropdown
   - Patient: (Optional) Select a patient
   - Blood Record: Select the blood record you just created
   - Blood Bank: Select "City Blood Bank"
   - Address: "Downtown Donation Center"
   - Notes: "Regular donation"
   - Click **Record Donation**

### **Scenario 5: Record an Organ Donation**
1. Click **Donations** tab
2. Click **Organ Donation** button
3. **Create Organ Record First**:
   - Organ Type: "Kidney"
   - Availability Status: Available
   - Organ Bank: Select "City Organ Bank"
   - Condition Description: "Good condition, suitable for transplant"
   - Click **Create Organ Record**
4. **Record the Donation**:
   - Donor: Select a donor
   - Patient: (Optional) Select a patient
   - Organ Record: Select the organ record you created
   - Organ Bank: Select "City Organ Bank"
   - Address: "Hospital Complex"
   - Notes: "Emergency organ donation"
   - Click **Record Donation**

### **Scenario 6: Find Matching Donors**
1. Click **Matching Donors** tab
2. Select a patient from the dropdown
3. Click **Find Matches**
4. View the matching donors with the same blood group

## 🔍 **API Testing (Backend)**

### **Test Endpoints Directly**
Visit http://localhost:8000/docs and test these endpoints:

1. **GET /donors** - Should return list of donors
2. **POST /donor** - Add a new donor
3. **GET /patients** - Should return list of patients
4. **POST /patient** - Add a new patient
5. **GET /matching-donors/{patient_id}** - Find matching donors

### **Sample API Requests**

**Add Donor (POST /donor)**:
```json
{
  "team_id": 1,
  "age": 28,
  "gender": "Male",
  "blood_group": "A+",
  "disease": null,
  "contact": "555-9999",
  "address": "789 Oak Street"
}
```

**Add Patient (POST /patient)**:
```json
{
  "team_id": 1,
  "age": 35,
  "gender": "Female",
  "blood_group": "A+",
  "date_of_intake": "2024-01-15",
  "contact": "555-8888",
  "address": "321 Pine Avenue"
}
```

## ⚠️ **Common Issues & Solutions**

### **Frontend Issues**

**1. "Network Error" when submitting forms**
- **Solution**: Check if backend is running on http://localhost:8000
- **Check**: Open http://localhost:8000/docs to verify

**2. Empty dropdowns (no teams, donors, patients)**
- **Solution**: Import sample data: `mysql -u root -p < sample_data.sql`
- **Or**: Add data manually through the API docs

**3. "CORS Error" in browser console**
- **Solution**: Backend CORS is configured for localhost:3000 and localhost:5173
- **Check**: Make sure frontend is on correct port

### **Backend Issues**

**1. "Can't connect to MySQL server"**
- **Solution**: Start MySQL service
- **Check**: Run `mysql -u root -p` to test connection

**2. "Access denied for user 'root'"**
- **Solution**: Update password in `backend/.env`
- **Format**: `DATABASE_URL=mysql+pymysql://root:YOUR_PASSWORD@localhost:3306/blood_organs_donation`

**3. "Table doesn't exist"**
- **Solution**: Import database schema: `mysql -u root -p < blood_organs_donation_DMBS.sql`

## 📊 **Expected Results**

### **After Successful Testing**
- ✅ Can view existing donors and patients
- ✅ Can add new donors and patients
- ✅ Can create blood and organ records
- ✅ Can record donations linking donors to blood/organs
- ✅ Can find matching donors for patients
- ✅ All forms validate properly
- ✅ Data persists in MySQL database
- ✅ API endpoints respond correctly

### **Database Verification**
Check your data in MySQL:
```sql
USE blood_organs_donation;
SELECT COUNT(*) FROM donor;
SELECT COUNT(*) FROM patient;
SELECT COUNT(*) FROM donation_record;
SELECT * FROM donor WHERE blood_group = 'O+';
```

## 🚀 **Advanced Testing**

### **Load Testing**
1. Add 10+ donors with different blood groups
2. Add 10+ patients with various blood groups
3. Record multiple donations
4. Test matching functionality with different scenarios

### **Edge Cases**
1. Try submitting forms with missing required fields
2. Test with invalid data (negative ages, etc.)
3. Test matching with patients who have no matching donors
4. Test with very long text in address/notes fields

## 📝 **Test Checklist**

- [ ] Backend starts without errors
- [ ] Frontend loads at http://localhost:3001
- [ ] API documentation accessible at http://localhost:8000/docs
- [ ] Can view existing data (if sample data imported)
- [ ] Can add new donor successfully
- [ ] Can add new patient successfully
- [ ] Can create blood record
- [ ] Can create organ record
- [ ] Can record blood donation
- [ ] Can record organ donation
- [ ] Can find matching donors
- [ ] Blood group filters work
- [ ] Form validation works
- [ ] Data persists after page refresh
- [ ] No console errors in browser
- [ ] All API endpoints respond correctly

## 🎉 **Success Criteria**
Your application is working correctly if:
1. All checklist items above are completed
2. Data flows from frontend to backend to database
3. No critical errors in browser console or terminal
4. All major features function as expected

---

**Happy Testing! 🩸❤️**