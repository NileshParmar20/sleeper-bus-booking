export const SCHEMA_QUERIES = [
  `CREATE TABLE IF NOT EXISTS stations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      code VARCHAR(10) NOT NULL UNIQUE,
      display_order INT NOT NULL,
      distance_from_start INT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(100),
      email VARCHAR(100) UNIQUE,
      phone VARCHAR(15) UNIQUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS otp_verifications (
      id INT AUTO_INCREMENT PRIMARY KEY,
      identifier VARCHAR(100) NOT NULL,
      otp_code VARCHAR(6) NOT NULL,
      expires_at DATETIME NOT NULL,
      is_verified BOOLEAN DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS buses (
      id INT AUTO_INCREMENT PRIMARY KEY,
      bus_number VARCHAR(20) NOT NULL UNIQUE,
      bus_type ENUM('sleeper', 'seater') DEFAULT 'sleeper',
      total_seats INT DEFAULT 40,
      departure_time TIME NOT NULL,
      arrival_time TIME NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS seats (
      id INT AUTO_INCREMENT PRIMARY KEY,
      bus_id INT NOT NULL,
      seat_number VARCHAR(10) NOT NULL,
      seat_type ENUM('lower', 'upper') NOT NULL,
      position ENUM('window', 'aisle') NOT NULL,
      base_price DECIMAL(10, 2) NOT NULL,
      FOREIGN KEY (bus_id) REFERENCES buses(id),
      UNIQUE(bus_id, seat_number)
  )`,
  `CREATE TABLE IF NOT EXISTS bookings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      pnr VARCHAR(20) NOT NULL UNIQUE,
      user_id INT NOT NULL,
      bus_id INT NOT NULL,
      journey_date DATE NOT NULL,
      boarding_station_id INT NOT NULL,
      dropping_station_id INT NOT NULL,
      total_amount DECIMAL(10, 2) NOT NULL,
      status ENUM('confirmed', 'cancelled') DEFAULT 'confirmed',
      confirmation_prob DECIMAL(5, 2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (bus_id) REFERENCES buses(id),
      FOREIGN KEY (boarding_station_id) REFERENCES stations(id),
      FOREIGN KEY (dropping_station_id) REFERENCES stations(id)
  )`,
  `CREATE TABLE IF NOT EXISTS passengers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      booking_id INT NOT NULL,
      seat_id INT NOT NULL,
      name VARCHAR(100) NOT NULL,
      age INT NOT NULL,
      gender ENUM('M', 'F', 'O'),
      meal_id INT,
      fare DECIMAL(10,2), 
      FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
      FOREIGN KEY (seat_id) REFERENCES seats(id)
  )`,
  `CREATE TABLE IF NOT EXISTS meals (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      type ENUM('veg', 'non-veg', 'jain', 'snacks') NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      available BOOLEAN DEFAULT 1
  )`,
  `CREATE TABLE IF NOT EXISTS token_blacklist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    token TEXT NOT NULL,
    blacklisted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`
];