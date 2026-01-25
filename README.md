# 🚌 Sleeper Bus Ticket Booking System
**Route:** Ahmedabad → Mumbai

**Role:** AI/ML Software Engineer  
**Assignment:** Sleeper Bus Ticket Booking System  
**Deadline:** Sunday, 25 January 2026 | 23:59 PM

---

## 📌 Project Overview

This project implements a **web-based sleeper bus ticket booking system** for a single bus operating between **Ahmedabad and Mumbai**, with support for **multiple intermediate stations**.

A unique aspect of this system is the **integration of meal booking during checkout** along with a **mock AI/ML-based booking confirmation prediction**.

The goal of this assignment is to demonstrate:
- Product thinking
- Backend API design
- UI/UX planning
- Analytical reasoning using simulated ML logic

---

## ⚙️ System Assumptions

- Only **one sleeper bus** exists in the system
- The bus runs on a fixed route: Ahmedabad → Mumbai
- Multiple intermediate stations are supported
- Payment gateway is **not required**
- Booking prediction uses **mock / simulated data**

---

## ✨ Core Features

1. **Station & Route Selection**
   - Select boarding and dropping points
   - Supports intermediate stations

2. **Seat Availability & Booking**
   - Visual sleeper seat layout
   - Real-time seat availability
   - Prevents double booking

3. **Meal Booking Integration**
   - Optional meal selection during checkout
   - Meal linked to booking ID

4. **Booking Management**
   - Booking confirmation
   - Booking history per user

5. **Cancellation Flow**
   - Cancel confirmed bookings
   - Automatically frees seats

6. **Booking Confirmation Prediction (Mock AI/ML)**
   - Predicts booking success probability (%)
   - Based on historical patterns

7. **Authentication (OTP-based)**
   - Login via Email / Phone OTP
   - Stateless JWT authentication

---

## 🧪 Test Cases

### ✅ Functional Test Cases
- Fetch seat availability successfully
- Book one or multiple seats
- Store meal selection with booking
- Cancel booking and restore seat availability
- Fetch booking history
- Validate OTP and login flow

### ⚠️ Edge Cases
- Booking already booked seats
- OTP expiration
- Invalid seat numbers
- Booking without meal selection
- Cancellation after departure time

### 🎨 UI/UX Validation
- Disabled UI for booked seats
- Clear success/error notifications
- Smooth multi-step booking flow
- Responsive layout for different screens

---

## 🎨 UI/UX Design

📎 **Figma Prototype Link:**  
👉 https://www.figma.com/make/EHL5M9G7kTbwQZvPV0Z86P/Sleeper-Bus-Booking-UI-Design?t=1RbQyEEyBe1h3OVd-1

The UI flow was designed before implementation to ensure clarity, simplicity, and usability.

---

## 🧩 Backend APIs

### Mandatory Endpoints

| Endpoint | Method | Description |
|--------|------|------------|
| `/api/seats` | GET | Fetch seat availability |
| `/api/bookings/book` | POST | Book seats |
| `/api/bookings/cancel` | POST | Cancel booking |
| `/api/meals` | GET | Fetch meals |
| `/api/bookings/history` | GET | Booking history |

Additional endpoints include station list, OTP authentication, and prediction APIs.

---

## 🤖 Booking Confirmation Prediction (Mock)

- Uses simulated historical data
- Outputs confirmation probability (%)
- Detailed documentation available in `PREDICTION_APPROACH.md`

---

## 📁 Repository Structure

sleeper-bus-booking-main/
│
├── .gitignore
│
├── ai-service/
│   ├── train_model.py          # Train mock ML model
│   ├── evaluate_model.py       # Evaluate model performance
│   ├── predict.py              # Prediction script (probability %)
│   └── requirements.txt        # Python dependencies
│
├── frontend/
│   ├── .gitignore
│   ├── README.md
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── vercel.json
│   │
│   ├── public/
│   │   └── vite.svg
│   │
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       │
│       ├── api/
│       │   └── axios.js        # API client
│       │
│       ├── assets/
│       │   └── react.svg
│       │
│       ├── components/
│       │   ├── Navbar.jsx
│       │   └── ui.jsx
│       │
│       ├── context/
│       │   └── AuthContext.jsx
│       │
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Buses.jsx
│       │   ├── SeatSelection.jsx
│       │   ├── BookingSummary.jsx
│       │   ├── MyBookings.jsx
│       │   ├── Profile.jsx
│       │   ├── Settings.jsx
│       │   ├── Login.jsx
│       │   └── VerifyOTP.jsx
│       │
│       └── utils/
│           └── cn.js
│
├── server/
│   ├── app.js                  # Express app entry
│   ├── package.json
│   ├── package-lock.json
│   │
│   └── src/
│       ├── config/
│       │   ├── db.js
│       │   └── initDb.js
│       │
│       ├── controllers/
│       │   ├── authController.js
│       │   ├── bookingController.js
│       │   ├── seatController.js
│       │   ├── mealController.js
│       │   └── predictionController.js
│       │
│       ├── middleware/
│       │   └── authMiddleware.js
│       │
│       ├── models/
│       │   └── schema.js
│       │
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── bookingRoutes.js
│       │   └── busRoutes.js
│       │
│       └── utils/
│           └── aiCaller.js      # Calls AI prediction service
│
├── README.md
├── PREDICTION_APPROACH.md
├── PROJECT_SUMMARY.md
└── SETUP_GUIDE.md



---

## 📌 Submission Notes

- All documentation and source code are included
- Links are public
- Prediction logic is mock-based as allowed

---

## 🏁 Conclusion

This project demonstrates a complete backend-driven booking flow with integrated product thinking, clean APIs, and analytical reasoning through simulated AI/ML logic.
