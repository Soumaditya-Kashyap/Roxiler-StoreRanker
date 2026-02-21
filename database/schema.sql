-- StoreRanker Database Schema

DROP DATABASE IF EXISTS storeranker;
CREATE DATABASE storeranker;
USE storeranker;

CREATE TABLE users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(60)  NOT NULL,
  email      VARCHAR(100) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  address    VARCHAR(400) NOT NULL,
  role       ENUM('admin', 'user', 'store_owner') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE stores (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(60)  NOT NULL UNIQUE,
  email      VARCHAR(100) NOT NULL UNIQUE,
  address    VARCHAR(400) NOT NULL,
  owner_id   INT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE ratings (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  store_id   INT NOT NULL,
  rating     TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_user_store (user_id, store_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);

-- ===== SEED DATA =====
-- All seed user passwords: Admin@1234 (admin), Test@1234 (everyone else)

-- Admin user (password: Admin@1234)
INSERT INTO users (name, email, password, address, role) VALUES
('System Administrator', 'admin@storeranker.com', '$2b$10$mlubhA5H5t.zu8zRC2Gh0eclPiT6DP2rTXR6fk6KFHWSnc3lORsgu', '100 Admin Road, New York', 'admin');

-- Store owners (password: Test@1234)
INSERT INTO users (name, email, password, address, role) VALUES
('Rahul Sharma', 'rahul@stores.com', '$2b$10$LbyfD3WMCWcYw7UelWGmB.gWK6tlyywz0di/hyYd7AX.JynGjRgA.', '45 MG Road, Bangalore', 'store_owner'),
('Priya Patel', 'priya@stores.com', '$2b$10$LbyfD3WMCWcYw7UelWGmB.gWK6tlyywz0di/hyYd7AX.JynGjRgA.', '12 Park Street, Mumbai', 'store_owner'),
('Amit Kumar', 'amit@stores.com', '$2b$10$LbyfD3WMCWcYw7UelWGmB.gWK6tlyywz0di/hyYd7AX.JynGjRgA.', '78 Lake View, Delhi', 'store_owner');

-- Normal users (password: Test@1234)
INSERT INTO users (name, email, password, address, role) VALUES
('Soumaditya', 'soumaditya@test.com', '$2b$10$LbyfD3WMCWcYw7UelWGmB.gWK6tlyywz0di/hyYd7AX.JynGjRgA.', '10 Rose Lane, Kolkata', 'user'),
('Neha Singh', 'neha@test.com', '$2b$10$LbyfD3WMCWcYw7UelWGmB.gWK6tlyywz0di/hyYd7AX.JynGjRgA.', '33 Hill Road, Pune', 'user'),
('Arjun Mehta', 'arjun@test.com', '$2b$10$LbyfD3WMCWcYw7UelWGmB.gWK6tlyywz0di/hyYd7AX.JynGjRgA.', '5 River Side, Chennai', 'user');

-- Stores (linked to store owners)
INSERT INTO stores (name, email, address, owner_id) VALUES
('FreshMart Grocery', 'freshmart@store.com', '22 Market Street, Bangalore', 2),
('BookWorm Library', 'bookworm@store.com', '55 College Road, Mumbai', 3),
('TechZone Electronics', 'techzone@store.com', '90 IT Park, Delhi', 4),
('Green Cafe', 'greencafe@store.com', '15 Garden Lane, Bangalore', 2),
('Style Hub Fashion', 'stylehub@store.com', '40 Mall Road, Mumbai', 3);

-- Sample ratings
INSERT INTO ratings (user_id, store_id, rating) VALUES
(5, 1, 4),
(5, 2, 5),
(5, 3, 3),
(6, 1, 5),
(6, 2, 4),
(6, 4, 3),
(7, 3, 4),
(7, 5, 5),
(7, 1, 3);
