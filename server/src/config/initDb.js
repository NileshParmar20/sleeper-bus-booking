import mysql from 'mysql2/promise';
import { SCHEMA_QUERIES } from '../models/schema.js';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure .env is loaded from the correct path relative to this file
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const initDb = async () => {
  // 1. Connect to MySQL Server (No database specified yet)
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  try {
    console.log("🛠️  Initializing System...");

    // 2. Create Database if missing and switch to it
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    await connection.query(`USE ${process.env.DB_NAME}`);
    console.log(`✅ Database "${process.env.DB_NAME}" verified.`);

    // 3. Create Tables based on your schema.js
    for (const query of SCHEMA_QUERIES) {
      await connection.query(query);
    }
    console.log("✅ Tables synchronized.");

    // 4. SEED DATA LOGIC
    const [rows] = await connection.query('SELECT COUNT(*) as count FROM stations');
    if (rows[0].count === 0) {
      console.log("🌱 Seeding initial data...");
      
      // Seed Stations
      await connection.query(`
        INSERT INTO stations (name, code, display_order, distance_from_start) VALUES 
        ('Ahmedabad', 'AMD', 1, 0), ('Surat', 'SRT', 2, 265), 
        ('Vapi', 'VAPI', 3, 362), ('Mumbai', 'MUM', 4, 492)
      `);

      // Seed Bus
      const [busResult] = await connection.query(`
        INSERT INTO buses (bus_number, bus_type, total_seats, departure_time, arrival_time) 
        VALUES ('GJ01-BT-1234', 'sleeper', 40, '21:00:00', '06:00:00')
      `);
      const busId = busResult.insertId;

      // Seed Meals
      await connection.query(`
        INSERT INTO meals (name, type, price) VALUES 
        ('Standard Veg Thali', 'veg', 180.00), ('Chicken Curry', 'non-veg', 250.00)
      `);

      // NEW: Seed 40 Seats (20 Lower, 20 Upper)
      console.log("💺 Seeding bus seats...");
      const seats = [];
      // Generate Lower Deck (L1-L20) and Upper Deck (U1-U20)
      for (let i = 1; i <= 20; i++) {
        seats.push([busId, `L${i}`, 'lower', i % 2 === 0 ? 'aisle' : 'window', 1200.00]);
        seats.push([busId, `U${i}`, 'upper', i % 2 === 0 ? 'aisle' : 'window', 1000.00]);
      }

      await connection.query(
        'INSERT INTO seats (bus_id, seat_number, seat_type, position, base_price) VALUES ?',
        [seats]
      );

      console.log("✅ Seeding complete.");
    }

  } catch (err) {
    console.error("❌ Critical Error during init:", err.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
};

export default initDb;