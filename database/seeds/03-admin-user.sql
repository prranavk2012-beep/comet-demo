-- Seed admin user (password: Admin123! - change in production)
-- Note: This is a bcrypt hash, you should change this in production
INSERT INTO users (id, email, password_hash, first_name, last_name, role, email_verified) VALUES
    (gen_random_uuid(), 'admin@cleantrack.local', '$2b$10$K9ZJ.yQZGZGZGZGZGZGZGuK9ZJ.yQZGZGZGZGZGZGZGZGZGZGZG', 'System', 'Administrator', 'admin', true);
