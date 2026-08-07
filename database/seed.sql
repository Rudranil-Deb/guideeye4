-- GuideEye Database Initial Seed SQL script

INSERT INTO locations (id, name, short_code, category, building_code, x, y, floor_level, is_accessible, has_elevator, has_ramp, description, operating_hours)
VALUES 
('loc_cs_dept', 'Computer Science Department', 'CS', 'department', 'Bldg-101', 250, 200, 3, TRUE, TRUE, TRUE, 'Home to AI labs and software engineering lecture halls.', '08:00 AM - 08:00 PM'),
('loc_central_library', 'Central Library & Knowledge Hub', 'LIB', 'library', 'Bldg-102', 500, 220, 4, TRUE, TRUE, TRUE, '4-story library with silent study zones.', '07:00 AM - 11:00 PM'),
('loc_main_cafeteria', 'Main Student Cafeteria', 'CAF', 'canteen', 'Bldg-103', 380, 360, 1, TRUE, FALSE, TRUE, 'Multi-cuisine food court serving fresh meals.', '07:30 AM - 09:00 PM'),
('loc_admin_block', 'Administration Building', 'ADM', 'office', 'Bldg-100', 500, 480, 2, TRUE, TRUE, TRUE, 'Dean office, registrar, and financial services.', '09:00 AM - 05:00 PM'),
('loc_health_center', 'University Health & Medical Center', 'MED', 'medical', 'Bldg-105', 720, 220, 1, TRUE, TRUE, TRUE, '24/7 medical clinic and emergency first aid.', '24 Hours / 7 Days'),
('loc_security_hq', 'Campus Security Headquarters', 'SEC', 'security', 'Bldg-106', 750, 460, 1, TRUE, FALSE, TRUE, 'Campus safety command center and lost & found.', '24 Hours / 7 Days');

INSERT INTO users (id, email, password_hash, name, role)
VALUES ('usr_admin_1', 'admin@guideeye.edu', '$2a$10$wT.4839v2x.3.sample', 'Campus Admin', 'superadmin');
