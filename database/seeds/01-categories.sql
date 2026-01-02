-- Seed issue categories
INSERT INTO categories (id, name, slug, description, icon, color) VALUES
    (gen_random_uuid(), 'Potholes', 'potholes', 'Road surface damage including cracks, holes, and uneven pavement', 'road', '#E74C3C'),
    (gen_random_uuid(), 'Trash & Waste', 'trash-waste', 'Illegal dumping, overflowing bins, and debris', 'trash', '#F39C12'),
    (gen_random_uuid(), 'Street Lights', 'street-lights', 'Broken or malfunctioning street lighting', 'lightbulb', '#F1C40F'),
    (gen_random_uuid(), 'Graffiti & Vandalism', 'graffiti-vandalism', 'Unwanted markings, tags, and property damage', 'spray-can', '#9B59B6'),
    (gen_random_uuid(), 'Water Issues', 'water-issues', 'Leaks, flooding, and water main problems', 'tint', '#3498DB'),
    (gen_random_uuid(), 'Parks & Recreation', 'parks-recreation', 'Issues with public parks, playgrounds, and recreational facilities', 'tree', '#27AE60'),
    (gen_random_uuid(), 'Traffic Signs', 'traffic-signs', 'Missing, damaged, or incorrect traffic signage', 'sign', '#E67E22'),
    (gen_random_uuid(), 'Sidewalks', 'sidewalks', 'Damaged, blocked, or uneven walkways', 'walking', '#95A5A6'),
    (gen_random_uuid(), 'Public Transit', 'public-transit', 'Bus stops, shelters, and transit-related issues', 'bus', '#1ABC9C'),
    (gen_random_uuid(), 'Noise Complaints', 'noise-complaints', 'Excessive noise disturbances', 'volume-up', '#E91E63');
