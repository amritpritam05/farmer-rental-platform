-- ------------------------------------------------------------------
-- schema.sql
-- Run this once to create the database and users table:
--   mysql -u root -p < sql/schema.sql
-- ------------------------------------------------------------------

CREATE DATABASE IF NOT EXISTS farmer_auth;
USE farmer_auth;

CREATE TABLE IF NOT EXISTS users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(50)  NOT NULL,
  email         VARCHAR(100) NOT NULL UNIQUE,
  phone         VARCHAR(10)  NOT NULL UNIQUE,
  password      VARCHAR(255) NOT NULL,          -- stores the bcrypt hash, never plain text
  role          ENUM('Farmer', 'Owner') NOT NULL DEFAULT 'Farmer',
  is_active     TINYINT(1)   NOT NULL DEFAULT 1,
  created_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Indexes on email/phone are created implicitly by UNIQUE, but explicit
-- names make them easier to reference/drop later if needed.
CREATE INDEX idx_users_email ON users (email);
CREATE INDEX idx_users_phone ON users (phone);
