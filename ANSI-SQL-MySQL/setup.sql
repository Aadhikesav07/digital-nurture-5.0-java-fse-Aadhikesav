DROP DATABASE IF EXISTS community_hub_db;
CREATE DATABASE community_hub_db;
USE community_hub_db;

CREATE TABLE portal_members (
    member_id INT PRIMARY KEY AUTO_INCREMENT,
    member_name VARCHAR(100) NOT NULL,
    email_address VARCHAR(100) NOT NULL UNIQUE,
    home_city VARCHAR(100) NOT NULL,
    joined_on DATE NOT NULL
);

CREATE TABLE community_events (
    event_id INT PRIMARY KEY AUTO_INCREMENT,
    event_name VARCHAR(200) NOT NULL,
    event_details TEXT,
    venue_city VARCHAR(100) NOT NULL,
    starts_at DATETIME NOT NULL,
    ends_at DATETIME NOT NULL,
    event_state ENUM ('upcoming', 'completed', 'cancelled') NOT NULL,
    host_member_id INT,
    FOREIGN KEY (host_member_id) REFERENCES portal_members(member_id)
);

CREATE TABLE session_agenda (
    session_id INT PRIMARY KEY AUTO_INCREMENT,
    linked_event_id INT NOT NULL,
    session_name VARCHAR(200) NOT NULL,
    speaker_full_name VARCHAR(100) NOT NULL,
    session_start DATETIME NOT NULL,
    session_end DATETIME NOT NULL,
    FOREIGN KEY (linked_event_id) REFERENCES community_events(event_id)
);

CREATE TABLE event_enrollments (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    member_id INT NOT NULL,
    event_id INT NOT NULL,
    enrolled_on DATE NOT NULL,
    FOREIGN KEY (member_id) REFERENCES portal_members(member_id),
    FOREIGN KEY (event_id) REFERENCES community_events(event_id)
);

CREATE TABLE feedback_log (
    feedback_id INT PRIMARY KEY AUTO_INCREMENT,
    member_id INT NOT NULL,
    event_id INT NOT NULL,
    score INT NOT NULL CHECK (score BETWEEN 1 AND 5),
    feedback_text TEXT,
    shared_on DATE NOT NULL,
    FOREIGN KEY (member_id) REFERENCES portal_members(member_id),
    FOREIGN KEY (event_id) REFERENCES community_events(event_id)
);

CREATE TABLE resource_bank (
    resource_id INT PRIMARY KEY AUTO_INCREMENT,
    event_id INT NOT NULL,
    asset_kind ENUM ('pdf', 'image', 'link') NOT NULL,
    asset_link VARCHAR(255) NOT NULL,
    added_on DATETIME NOT NULL,
    FOREIGN KEY (event_id) REFERENCES community_events(event_id)
);

INSERT INTO portal_members (member_id, member_name, email_address, home_city, joined_on) VALUES
(1, 'Aarav Menon', 'aarav@example.com', 'Bengaluru', DATE_SUB(CURDATE(), INTERVAL 120 DAY)),
(2, 'Kavya Nair', 'kavya@example.com', 'Hyderabad', DATE_SUB(CURDATE(), INTERVAL 95 DAY)),
(3, 'Ishan Verma', 'ishan@example.com', 'Pune', DATE_SUB(CURDATE(), INTERVAL 80 DAY)),
(4, 'Ritu Sharma', 'ritu@example.com', 'Bengaluru', DATE_SUB(CURDATE(), INTERVAL 55 DAY)),
(5, 'Dev Patel', 'dev@example.com', 'Hyderabad', DATE_SUB(CURDATE(), INTERVAL 18 DAY)),
(6, 'Sana Khan', 'sana@example.com', 'Chennai', DATE_SUB(CURDATE(), INTERVAL 7 DAY));

INSERT INTO community_events (event_id, event_name, event_details, venue_city, starts_at, ends_at, event_state, host_member_id) VALUES
(1, 'Civic Tech Meetup', 'A practical meetup for local builders and volunteers.', 'Bengaluru', TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 10 DAY), '10:00:00'), TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 10 DAY), '16:00:00'), 'upcoming', 1),
(2, 'Data Insights Summit', 'A focused summit on dashboards, reports, and analytics.', 'Pune', TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 20 DAY), '09:00:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 20 DAY), '17:00:00'), 'completed', 3),
(3, 'Design Sprint Camp', 'Hands-on design and prototyping sessions.', 'Hyderabad', TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 30 DAY), '10:00:00'), TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 32 DAY), '16:00:00'), 'upcoming', 2),
(4, 'Volunteer Welcome Day', 'Orientation for first-time community volunteers.', 'Chennai', TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 45 DAY), '11:00:00'), TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 45 DAY), '14:00:00'), 'upcoming', 6);

INSERT INTO session_agenda (session_id, linked_event_id, session_name, speaker_full_name, session_start, session_end) VALUES
(1, 1, 'Opening Notes', 'Aarav Menon', TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 10 DAY), '10:00:00'), TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 10 DAY), '11:00:00')),
(2, 1, 'Web Accessibility Lab', 'Kavya Nair', TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 10 DAY), '11:15:00'), TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 10 DAY), '12:30:00')),
(3, 2, 'Analytics in Action', 'Ishan Verma', TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 20 DAY), '09:30:00'), TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 20 DAY), '11:00:00')),
(4, 3, 'Design Systems Basics', 'Aarav Menon', TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 30 DAY), '10:00:00'), TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 30 DAY), '12:00:00')),
(5, 1, 'API Clinic', 'Dev Patel', TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 10 DAY), '11:45:00'), TIMESTAMP(DATE_ADD(CURDATE(), INTERVAL 10 DAY), '12:45:00'));

INSERT INTO event_enrollments (enrollment_id, member_id, event_id, enrolled_on) VALUES
(1, 1, 1, DATE_SUB(CURDATE(), INTERVAL 15 DAY)),
(2, 2, 1, DATE_SUB(CURDATE(), INTERVAL 14 DAY)),
(3, 3, 2, DATE_SUB(CURDATE(), INTERVAL 35 DAY)),
(4, 4, 2, DATE_SUB(CURDATE(), INTERVAL 32 DAY)),
(5, 5, 3, DATE_SUB(CURDATE(), INTERVAL 5 DAY)),
(6, 5, 3, DATE_SUB(CURDATE(), INTERVAL 4 DAY));

INSERT INTO feedback_log (feedback_id, member_id, event_id, score, feedback_text, shared_on) VALUES
(1, 3, 2, 4, 'Clear examples and practical insights.', DATE_SUB(CURDATE(), INTERVAL 19 DAY)),
(2, 4, 2, 5, 'Well paced and very useful.', DATE_SUB(CURDATE(), INTERVAL 19 DAY)),
(3, 2, 1, 2, 'Needs better seating arrangement.', DATE_SUB(CURDATE(), INTERVAL 9 DAY));

INSERT INTO resource_bank (resource_id, event_id, asset_kind, asset_link, added_on) VALUES
(1, 1, 'pdf', 'https://communityhub.example/resources/civic-tech-agenda.pdf', TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 12 DAY), '10:00:00')),
(2, 2, 'image', 'https://communityhub.example/resources/data-summit-poster.jpg', TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 28 DAY), '09:00:00')),
(3, 3, 'link', 'https://communityhub.example/resources/design-sprint-guide', TIMESTAMP(DATE_SUB(CURDATE(), INTERVAL 3 DAY), '15:00:00'));
