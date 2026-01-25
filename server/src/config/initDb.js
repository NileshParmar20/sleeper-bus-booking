import mysql from 'mysql2/promise';
import { SCHEMA_QUERIES } from '../models/schema.js';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const initDb = async () => {

  const connection = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 14426,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: {
    rejectUnauthorized: false // Required for Aiven
  }
});
  

  try {
    console.log("🛠️  Resetting System for Single-Bus Architecture...");

    // 1. Clean start
    await connection.query(`DROP DATABASE IF EXISTS ${process.env.DB_NAME}`);
    await connection.query(`CREATE DATABASE ${process.env.DB_NAME}`);
    await connection.query(`USE ${process.env.DB_NAME}`);
    console.log(`✅ Database "${process.env.DB_NAME}" initialized.`);

    // 2. Create Tables
    for (const query of SCHEMA_QUERIES) {
      await connection.query(query);
    }
    console.log("✅ Tables synchronized.");

    // 3. SEEDING SINGLE-BUS DATA
    console.log("🌱 Seeding production-ready data...");
      
    // Seed Stations for the Ahmedabad -> Mumbai route
    await connection.query(`
      INSERT INTO stations (name, code, display_order, distance_from_start) VALUES 
      ('Ahmedabad (ISCON)', 'AMD', 1, 0),
      ('Baroda (Amit Nagar)', 'BDQ', 2, 115),
      ('Surat (Kamrej)', 'SRT', 3, 265),
      ('Vapi', 'VAPI', 4, 365),
      ('Mumbai (Borivali)', 'MUM', 5, 492)
    `);

    // Seed EXACTLY ONE Bus
    const [busResult] = await connection.query(`
      INSERT INTO buses (bus_number, bus_type, total_seats, departure_time, arrival_time) 
      VALUES ('GJ-01-BT-1234', 'sleeper', 40, '21:00:00', '06:00:00')
    `);
    const busId = busResult.insertId;
    console.log(`✅ Single Bus Created (ID: ${busId})`);

    // Seed Meal Options
    await connection.query(`
      INSERT INTO meals (name, type, price) VALUES 
      ('Standard Veg Thali', 'veg', 180.00),
      ('Paneer Tikka Box', 'veg', 210.00),
      ('Chicken Curry Rice', 'non-veg', 250.00),
      ('Jain Khichdi', 'jain', 160.00)
    `);

    // Seed 40 Seats for this specific bus (20 Lower, 20 Upper)
    console.log("💺 Generating 40 seats for the bus...");
    const seats = [];
    for (let i = 1; i <= 20; i++) {
      // Lower Deck
      seats.push([busId, `L${i}`, 'lower', i % 2 === 0 ? 'aisle' : 'window', 1200.00]);
      // Upper Deck
      seats.push([busId, `U${i}`, 'upper', i % 2 === 0 ? 'aisle' : 'window', 1000.00]);
    }

    await connection.query(
      'INSERT INTO seats (bus_id, seat_number, seat_type, position, base_price) VALUES ?',
      [seats]
    );

    console.log("✅ Seeding complete. System is ready for a single-bus test.");

  } catch (err) {
    console.error("❌ Critical Error during init:", err.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
};

export default initDb;