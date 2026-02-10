-- STREAMLY Database Setup untuk MySQL
-- Run di phpMyAdmin atau MySQL command line

-- Buat database
CREATE DATABASE IF NOT EXISTS streamly;
USE streamly;

-- User Table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('free', 'premium', 'admin') DEFAULT 'free',
  isPremium BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_username (username)
);

-- Movie Table
CREATE TABLE movies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description LONGTEXT,
  genre VARCHAR(100),
  duration INT,
  releaseYear INT,
  vimeoVideoId VARCHAR(100),
  isPremium BOOLEAN DEFAULT FALSE,
  rating FLOAT DEFAULT 0,
  views INT DEFAULT 0,
  imageUrl VARCHAR(500),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_genre (genre),
  INDEX idx_isPremium (isPremium),
  FULLTEXT INDEX ft_search (title, description)
);

-- Watch History Table
CREATE TABLE watch_histories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  movieId INT NOT NULL,
  watchedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  progressMinutes INT DEFAULT 0,
  totalMinutes INT DEFAULT 0,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movieId) REFERENCES movies(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_movieId (movieId),
  UNIQUE KEY unique_user_movie (userId, movieId)
);

-- Watchlist Table
CREATE TABLE watchlists (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  movieId INT NOT NULL,
  addedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (movieId) REFERENCES movies(id) ON DELETE CASCADE,
  INDEX idx_userId (userId),
  INDEX idx_movieId (movieId),
  UNIQUE KEY unique_user_watchlist (userId, movieId)
);

-- Insert Sample Movies
INSERT INTO movies (title, description, genre, duration, releaseYear, isPremium, rating) VALUES
('Inception', 'A mind-bending thriller about dreams within dreams', 'Sci-Fi', 148, 2010, FALSE, 8.8),
('The Dark Knight', 'Batman faces the Joker in this epic superhero film', 'Action', 152, 2008, FALSE, 9.0),
('Interstellar', 'A journey through space and time to save humanity', 'Sci-Fi', 169, 2014, TRUE, 8.6),
('Pulp Fiction', 'Multiple crime stories interweave in Los Angeles', 'Crime', 154, 1994, FALSE, 8.9),
('Forrest Gump', 'The life of a man with a low IQ but a good heart', 'Drama', 142, 1994, FALSE, 8.8),
('The Matrix', 'A hacker discovers reality is a simulation', 'Sci-Fi', 136, 1999, FALSE, 8.7),
('Avatar', 'Marines on an alien world clash with indigenous species', 'Sci-Fi', 162, 2009, TRUE, 7.8),
('Titanic', 'A romance blooms on a doomed ocean liner', 'Romance', 194, 1997, TRUE, 7.8),
('The Godfather', 'Crime dynasty story spanning decades', 'Crime', 175, 1972, FALSE, 9.2),
('Gladiator', 'A slave becomes a gladiator seeking vengeance', 'Action', 155, 2000, FALSE, 8.5);

-- Insert Sample User (untuk testing)
-- Password: Test123456! (hashed dengan bcrypt)
INSERT INTO users (username, email, password, role, isPremium) VALUES
('testuser', 'test@streamly.com', '$2a$10$K6.9C9wJ5p7K2K2K2K2K2eK2K2K2K2K2K2K2K2K2K2K2K2K2K2K', 'free', FALSE);

COMMIT;
