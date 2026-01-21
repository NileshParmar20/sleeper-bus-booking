import mysql from 'mysql2/promise';
import { SCHEMA_QUERIES } from '../models/schema.js';
import dotenv from 'dotenv';

dotenv.config();

const initDb = async () => {
  // 1. First Connection (No DB specified)
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  try {
    console.log("🛠️  Initializing System...");

    // 2. Create Database if missing
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    await connection.query(`USE ${process.env.DB_NAME}`);
    console.log(`✅ Database "${process.env.DB_NAME}" verified.`);

    // 3. Create Tables
    for (const query of SCHEMA_QUERIES) {
      await connection.query(query);
    }
    console.log("✅ Tables synchronized.");

    // 4. SEED DATA LOGIC
    // Check if stations already have data to prevent duplicates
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
      await connection.query(`
        INSERT INTO buses (bus_number, bus_type, total_seats, departure_time, arrival_time) 
        VALUES ('GJ01-BT-1234', 'sleeper', 40, '21:00:00', '06:00:00')
      `);

      // Seed Meals
      await connection.query(`
        INSERT INTO meals (name, type, price) VALUES 
        ('Standard Veg Thali', 'veg', 180.00), ('Chicken Curry', 'non-veg', 250.00)
      `);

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