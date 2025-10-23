CREATE DATABASE IF NOT EXISTS blood_organs_donation;
USE blood_organs_donation;

SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE analyst (
  analyst_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE manager (
  manager_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE regteam (
  team_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE hospital (
  hospital_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  location VARCHAR(100)
) ENGINE=InnoDB;

CREATE TABLE blood_group_lookup (
  blood_group CHAR(3) PRIMARY KEY
) ENGINE=InnoDB;

INSERT INTO blood_group_lookup (blood_group) VALUES
  ('A+'),('A-'),('B+'),('B-'),('AB+'),('AB-'),('O+'),('O-');

CREATE TABLE bloodbank (
  blood_bank_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  location VARCHAR(100),
  analyst_id INT,
  FOREIGN KEY (analyst_id) REFERENCES analyst(analyst_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE organbank (
  organ_bank_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  location VARCHAR(100),
  manager_id INT,
  FOREIGN KEY (manager_id) REFERENCES manager(manager_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE organbank_hospital (
  organ_bank_id INT NOT NULL,
  hospital_id INT NOT NULL,
  contact_details VARCHAR(255),
  PRIMARY KEY (organ_bank_id, hospital_id),
  FOREIGN KEY (organ_bank_id) REFERENCES organbank(organ_bank_id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (hospital_id) REFERENCES hospital(hospital_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE donor (
  donor_id INT PRIMARY KEY AUTO_INCREMENT,
  team_id INT NOT NULL,
  age INT,
  gender VARCHAR(10),
  blood_group CHAR(3),
  disease VARCHAR(255),
  contact VARCHAR(32) UNIQUE,
  address VARCHAR(255),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL DEFAULT NULL,
  uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
  FOREIGN KEY (team_id) REFERENCES regteam(team_id),
  FOREIGN KEY (blood_group) REFERENCES blood_group_lookup(blood_group) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE patient (
  patient_id INT PRIMARY KEY AUTO_INCREMENT,
  team_id INT NOT NULL,
  age INT,
  gender VARCHAR(10),
  blood_group CHAR(3),
  date_of_intake DATE,
  contact VARCHAR(32),
  address VARCHAR(255),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL DEFAULT NULL,
  uuid CHAR(36) NOT NULL UNIQUE DEFAULT (UUID()),
  FOREIGN KEY (team_id) REFERENCES regteam(team_id),
  FOREIGN KEY (blood_group) REFERENCES blood_group_lookup(blood_group) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE blood (
  blood_id INT PRIMARY KEY AUTO_INCREMENT,
  blood_group CHAR(3) NOT NULL,
  quantity INT NOT NULL,
  collected_date DATETIME NOT NULL,
  stored_in_bank_id INT,
  FOREIGN KEY (blood_group) REFERENCES blood_group_lookup(blood_group) ON UPDATE CASCADE,
  FOREIGN KEY (stored_in_bank_id) REFERENCES bloodbank(blood_bank_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE organ (
  organ_id INT PRIMARY KEY AUTO_INCREMENT,
  organ_type VARCHAR(50) NOT NULL,
  condition_descr TEXT,
  availability_status ENUM('Available','Allocated','Used','Discarded') NOT NULL DEFAULT 'Available',
  stored_in_bank_id INT,
  FOREIGN KEY (stored_in_bank_id) REFERENCES organbank(organ_bank_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE donation_record (
  donation_id INT AUTO_INCREMENT PRIMARY KEY,
  donor_id INT NOT NULL,
  patient_id INT DEFAULT NULL,
  blood_id INT DEFAULT NULL,
  organ_id INT DEFAULT NULL,
  donation_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  donation_type ENUM('blood','organ') NOT NULL,
  address VARCHAR(255),
  blood_bank_id INT DEFAULT NULL,
  organ_bank_id INT DEFAULT NULL,
  created_by VARCHAR(100) DEFAULT USER(),
  notes TEXT,
  FOREIGN KEY (donor_id) REFERENCES donor(donor_id) ON DELETE RESTRICT ON UPDATE CASCADE,
  FOREIGN KEY (patient_id) REFERENCES patient(patient_id) ON DELETE SET NULL ON UPDATE CASCADE,
  FOREIGN KEY (blood_id) REFERENCES blood(blood_id) ON DELETE SET NULL ON UPDATE CASCADE,
  FOREIGN KEY (organ_id) REFERENCES organ(organ_id) ON DELETE SET NULL ON UPDATE CASCADE,
  FOREIGN KEY (blood_bank_id) REFERENCES bloodbank(blood_bank_id) ON DELETE SET NULL ON UPDATE CASCADE,
  FOREIGN KEY (organ_bank_id) REFERENCES organbank(organ_bank_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE audit_log (
  log_id BIGINT AUTO_INCREMENT PRIMARY KEY,
  table_name VARCHAR(64) NOT NULL,
  pk_value VARCHAR(255) DEFAULT NULL,
  action ENUM('INSERT','UPDATE','DELETE') NOT NULL,
  changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  changed_by VARCHAR(100) DEFAULT NULL,
  old_values JSON DEFAULT NULL,
  new_values JSON DEFAULT NULL,
  KEY idx_table_action (table_name, action)
) ENGINE=InnoDB;

CREATE TABLE donation_record (
    donation_id INT AUTO_INCREMENT PRIMARY KEY,
    donor_id INT NOT NULL,
    patient_id INT DEFAULT NULL,
    blood_id INT DEFAULT NULL,
    organ_id INT DEFAULT NULL,
    donation_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    donation_type ENUM('blood','organ') NOT NULL,
    address VARCHAR(255),
    blood_bank_id INT DEFAULT NULL,
    organ_bank_id INT DEFAULT NULL,
    created_by VARCHAR(100) DEFAULT (USER()),
    notes TEXT,
    FOREIGN KEY (donor_id) REFERENCES donor(donor_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    FOREIGN KEY (patient_id) REFERENCES patient(patient_id) ON DELETE SET NULL ON UPDATE CASCADE,
    FOREIGN KEY (blood_id) REFERENCES blood(blood_id) ON DELETE SET NULL ON UPDATE CASCADE,
    FOREIGN KEY (organ_id) REFERENCES organ(organ_id) ON DELETE SET NULL ON UPDATE CASCADE,
    FOREIGN KEY (blood_bank_id) REFERENCES bloodbank(blood_bank_id) ON DELETE SET NULL ON UPDATE CASCADE,
    FOREIGN KEY (organ_bank_id) REFERENCES organbank(organ_bank_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB;

ALTER TABLE donor ADD INDEX idx_donor_team_blood (team_id, blood_group);
ALTER TABLE patient ADD INDEX idx_patient_team_blood (team_id, blood_group);
ALTER TABLE bloodbank ADD INDEX idx_bloodbank_location (location);
ALTER TABLE organbank ADD INDEX idx_organbank_manager (manager_id);
ALTER TABLE blood ADD INDEX idx_blood_bank_group (stored_in_bank_id, blood_group);
ALTER TABLE organ ADD INDEX idx_organ_bank_type (stored_in_bank_id, organ_type);

DELIMITER $$
CREATE PROCEDURE find_matching_donors(IN p_patient_id INT)
BEGIN
  SELECT d.*
  FROM patient p
  JOIN donor d ON d.blood_group = p.blood_group
  WHERE p.patient_id = p_patient_id
    AND d.deleted_at IS NULL
  ORDER BY d.age ASC;
END$$
DELIMITER ;

DELIMITER $$

CREATE TRIGGER trg_donor_insert AFTER INSERT ON donor
FOR EACH ROW
BEGIN
  INSERT INTO audit_log (table_name, pk_value, action, changed_by, new_values)
  VALUES ('donor', NEW.donor_id, 'INSERT', USER(), 
  JSON_OBJECT(
    'donor_id', NEW.donor_id, 
    'team_id', NEW.team_id, 
    'blood_group', NEW.blood_group, 
    'contact', NEW.contact)
  );
END$$

CREATE TRIGGER trg_donor_update AFTER UPDATE ON donor
FOR EACH ROW
BEGIN
  INSERT INTO audit_log (table_name, pk_value, action, changed_by, old_values, new_values)
  VALUES ('donor', OLD.donor_id, 'UPDATE', USER(),
    JSON_OBJECT('old', JSON_OBJECT('age', OLD.age, 'disease', OLD.disease, 'contact', OLD.contact)),
    JSON_OBJECT('new', JSON_OBJECT('age', NEW.age, 'disease', NEW.disease, 'contact', NEW.contact))
  );
END$$

CREATE TRIGGER trg_donor_delete AFTER DELETE ON donor
FOR EACH ROW
BEGIN
  INSERT INTO audit_log (table_name, pk_value, action, changed_by, old_values)
  VALUES ('donor', OLD.donor_id, 'DELETE', USER(), 
  JSON_OBJECT(
    'donor_id', OLD.donor_id, 
    'team_id', OLD.team_id, 
    'blood_group', OLD.blood_group)
  );
END$$

DELIMITER ;