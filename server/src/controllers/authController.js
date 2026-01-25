import pool from '../config/db.js';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import twilio from 'twilio';

// --- Twilio Setup ---
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID, 
  process.env.TWILIO_AUTH_TOKEN
);

// --- Transporter Setup ---
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // Use SSL
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendOTP = async (req, res) => {
  const { identifier } = req.body;
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 5 * 60000);

  try {
    // 1. Save to DB
    await pool.query(
      'INSERT INTO otp_verifications (identifier, otp_code, expires_at) VALUES (?, ?, ?)',
      [identifier, otp, expiresAt]
    );

    const isEmail = identifier.includes('@');

    if (isEmail) {
      // 2a. Send via Nodemailer
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: identifier,
        subject: 'Your Bus Booking OTP',
        text: `Welcome! Your OTP for RedBus Clone is: ${otp}. Valid for 5 minutes.`,
      };
      await transporter.sendMail(mailOptions);
      console.log(`[AUTH] Email sent to ${identifier}`);
    } else {
      // 2b. Send via Twilio SMS
      console.log(`[AUTH] Attempting SMS for ${identifier}`);
      
      await twilioClient.messages.create({
        body: `Your Bus Booking OTP is: ${otp}. Valid for 5 minutes.`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: identifier // Ensure number is in E.164 format (e.g., +919876543210)
      });
      
      console.log(`[AUTH] Twilio SMS sent to ${identifier}`);
    }

    res.status(200).json({ 
        message: `OTP sent successfully to ${isEmail ? 'email' : 'phone'}`
    });
    console.log(`DEBUG: OTP for ${identifier} is ${otp}`);

  } catch (error) {
    console.error("SMS Error:", error.message);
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
        name: user.name || (isEmail ? user.email.split('@')[0] : user.phone)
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