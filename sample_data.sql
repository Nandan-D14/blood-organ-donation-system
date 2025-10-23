-- Sample data for Blood & Organ Donation System
USE blood_organs_donation;

-- Insert sample registration teams
INSERT INTO regteam (name) VALUES 
  ('Registration Team 1'),
  ('Registration Team 2'),
  ('Emergency Team');

-- Insert sample analysts
INSERT INTO analyst (name) VALUES 
  ('Dr. John Smith'),
  ('Dr. Sarah Johnson');

-- Insert sample managers
INSERT INTO manager (name) VALUES 
  ('Michael Brown'),
  ('Emily Davis');

-- Insert sample hospitals
INSERT INTO hospital (name, location) VALUES 
  ('City General Hospital', 'Downtown'),
  ('Memorial Hospital', 'Westside'),
  ('St. Mary Medical Center', 'Eastside');

-- Insert sample blood banks
INSERT INTO bloodbank (name, location, analyst_id) VALUES 
  ('City Blood Bank', 'Downtown', 1),
  ('Regional Blood Center', 'Westside', 2);

-- Insert sample organ banks
INSERT INTO organbank (name, location, manager_id) VALUES 
  ('City Organ Bank', 'Medical District', 1),
  ('Regional Organ Center', 'Hospital Complex', 2);

-- Insert sample donors
INSERT INTO donor (team_id, age, gender, blood_group, disease, contact, address) VALUES 
  (1, 25, 'Male', 'O+', NULL, '555-0101', '123 Main St'),
  (1, 30, 'Female', 'A+', NULL, '555-0102', '456 Oak Ave'),
  (2, 28, 'Male', 'B+', NULL, '555-0103', '789 Pine Rd'),
  (2, 35, 'Female', 'AB+', NULL, '555-0104', '321 Elm St'),
  (1, 40, 'Male', 'O-', NULL, '555-0105', '654 Maple Dr');

-- Insert sample patients
INSERT INTO patient (team_id, age, gender, blood_group, date_of_intake, contact, address) VALUES 
  (1, 45, 'Male', 'O+', '2024-01-15', '555-0201', '111 First St'),
  (2, 32, 'Female', 'A+', '2024-01-20', '555-0202', '222 Second Ave'),
  (1, 50, 'Male', 'B+', '2024-02-01', '555-0203', '333 Third Rd');

-- Insert sample blood records
INSERT INTO blood (blood_group, quantity, collected_date, stored_in_bank_id) VALUES 
  ('O+', 450, '2024-01-10 09:00:00', 1),
  ('A+', 450, '2024-01-12 10:30:00', 1),
  ('B+', 450, '2024-01-15 14:00:00', 2),
  ('AB+', 450, '2024-01-18 11:00:00', 2),
  ('O-', 450, '2024-01-20 15:30:00', 1);

-- Insert sample organ records
INSERT INTO organ (organ_type, condition_descr, availability_status, stored_in_bank_id) VALUES 
  ('Kidney', 'Good condition, suitable for transplant', 'Available', 1),
  ('Liver', 'Excellent condition', 'Available', 1),
  ('Heart', 'Good condition', 'Available', 2);

SELECT 'Sample data inserted successfully!' as Status;
