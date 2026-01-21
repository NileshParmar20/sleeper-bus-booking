import pool from '../config/db.js';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import axios from 'axios';

// --- Transporter Setup ---
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // App Password
  },
});

export const sendOTP = async (req, res) => {
  const { identifier } = req.body; // email or phone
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
      // 2b. Send via SMS (Example using Fast2SMS/Twilio logic)
      console.log(`[AUTH] SMS Triggered for ${identifier}: ${otp}`);
      
      // Uncomment and use your specific SMS API key from .env
      /*
      await axios.get(`https://www.fast2sms.com/dev/bulkV2?authorization=${process.env.SMS_API_KEY}&route=otp&variables_values=${otp}&numbers=${identifier}`);
      */
    }

    res.status(200).json({ 
        message: `OTP sent successfully to ${isEmail ? 'email' : 'phone'}`,
        // Removing OTP from response for security, but keeping console log for your testing
    });
    console.log(`DEBUG: OTP for ${identifier} is ${otp}`);

  } catch (error) {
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

    // Auto-Register/Login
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
    res.status(200).json({ token, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};