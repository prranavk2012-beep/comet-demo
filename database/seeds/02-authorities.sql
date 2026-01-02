-- Seed authorities
INSERT INTO authorities (id, name, code, type, description, jurisdiction, contact_email, contact_phone, website) VALUES
    (gen_random_uuid(), 'Department of Public Works', 'DPW', 'Public Works', 'Responsible for maintaining public infrastructure including roads, sidewalks, and public facilities', 'City-wide', 'dpw@city.gov', '555-0100', 'https://city.gov/dpw'),
    (gen_random_uuid(), 'Sanitation Department', 'SAN', 'Sanitation', 'Handles waste collection, street cleaning, and illegal dumping', 'City-wide', 'sanitation@city.gov', '555-0200', 'https://city.gov/sanitation'),
    (gen_random_uuid(), 'Transportation Authority', 'TRANS', 'Transportation', 'Manages traffic signals, signs, and public transit infrastructure', 'City-wide', 'transport@city.gov', '555-0300', 'https://city.gov/transportation'),
    (gen_random_uuid(), 'Parks and Recreation', 'PARKS', 'Recreation', 'Maintains public parks, playgrounds, and recreational facilities', 'City-wide', 'parks@city.gov', '555-0400', 'https://city.gov/parks'),
    (gen_random_uuid(), 'Police Department', 'POLICE', 'Public Safety', 'Handles public safety issues including noise complaints and vandalism', 'City-wide', 'police@city.gov', '555-0500', 'https://city.gov/police');
