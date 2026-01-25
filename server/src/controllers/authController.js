import pool from '../config/db.js';
import jwt from 'jsonwebtoken';
import { Resend } from 'resend'; //
import twilio from 'twilio';

// --- Twilio Setup ---
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID, 
  process.env.TWILIO_AUTH_TOKEN
);

// --- Resend Setup  ---

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendOTP = async (req, res) => {
  const { identifier } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 5 * 60000); // Valid for 5 minutes

  try {
    // 1. Save to DB
    await pool.query(
      'INSERT INTO otp_verifications (identifier, otp_code, expires_at) VALUES (?, ?, ?)',
      [identifier, otp, expiresAt]
    );

    const isEmail = identifier.includes('@');

    if (isEmail) {
      // 2a. Send via Resend (HTTP-based, not blocked by Render)
      await resend.emails.send({
        from: 'BusBooking <onboarding@resend.dev>', // Use your verified domain once ready
        to: identifier,
        subject: 'Your Bus Booking OTP',
        html: `
          <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
            <h2 style="color: #dc2626;">Verification Code</h2>
            <p>Welcome! Your OTP for Sleeper Bus Booking is:</p>
            <h1 style="letter-spacing: 5px; color: #111827;">${otp}</h1>
            <p style="color: #6b7280; font-size: 14px;">This code is valid for 5 minutes.</p>
          </div>
        `
      });
      console.log(`[AUTH] Resend Email sent to ${identifier}`);
    } else {
      // 2b. Send via Twilio SMS
      console.log(`[AUTH] Attempting SMS for ${identifier}`);
      
      await twilioClient.messages.create({
        body: `Your Bus Booking OTP is: ${otp}. Valid for 5 minutes.`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: identifier 
      });
      
      console.log(`[AUTH] Twilio SMS sent to ${identifier}`);
    }

    res.status(200).json({ 
        message: `OTP sent successfully to ${isEmail ? 'email' : 'phone'}`
    });
    console.log(`DEBUG: OTP for ${identifier} is ${otp}`);

  } catch (error) {
    console.error("Auth Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

export const verifyOTP = async (req, res) => {
  const { identifier, otp } = req.body;

  try {
    const [rows] = await pool.query(
      'SELECT * FROM otp_verifications WHERE identifier = ? AND otp_code = ? AND expires_at > NOW() AND is_verified = 0 ORDER BY created_at DESC LIMIT 1',
      [identifier, otp]
    );

    if (rows.length === 0) return res.status(400).json({ message: "Invalid or expired OTP" });

    await pool.query('UPDATE otp_verifications SET is_verified = 1 WHERE id = ?', [rows[0].id]);

    const isEmail = identifier.includes('@');
    let [userRows] = await pool.query(
        isEmail ? 'SELECT * FROM users WHERE email = ?' : 'SELECT * FROM users WHERE phone = ?', 
        [identifier]
    );
    
    let user = userRows[0];

    if (!user) {
      const field = isEmail ? 'email' : 'phone';
      const [result] = await pool.query(`INSERT INTO users (${field}) VALUES (?)`, [identifier]);
      user = { id: result.insertId, [field]: identifier };
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    
    res.status(200).json({ 
      token, 
      user: {
        id: user.id,
        email: user.email || null,
        phone: user.phone || null,
        name: user.name || (isEmail ? identifier.split('@')[0] : identifier)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const logout = async (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(400).json({ message: "No token provided" });

    // Add token to blacklist
    await pool.query('INSERT INTO token_blacklist (token) VALUES (?)', [token]);

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};