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
```
sleeper-bus-booking-main/
├── ai-service/                # Python-based ML Microservice
│   ├── train_model.py         # Model training script
│   ├── predict.py             # Flask/FastAPI probability server
│   ├── evaluate_model.py      # Accuracy & performance metrics
│   └── requirements.txt       # Python dependencies
├── frontend/                  # React + Vite Web Application
│   ├── src/
│   │   ├── api/axios.js       # Central API configuration
│   │   ├── pages/             # Booking flow views
│   │   └── context/           # Auth & State management
│   └── vite.config.js         # Build configuration
├── server/                    # Node.js + Express Backend
│   ├── src/
│   │   ├── config/initDb.js   # Automated DB & Seed setup
│   │   ├── controllers/       # Business logic
│   │   ├── models/schema.js   # MySQL Table definitions
│   │   └── routes/            # API Endpoints
│   └── app.js                 # Entry point
├── PREDICTION_APPROACH.md      # Detailed ML documentation
└── README.md                  # Main Project Documentation

```
---

## 📌 Submission Notes

- All documentation and source code are included
- Links are public
- Prediction logic is mock-based as allowed

---

## 🏁 Conclusion

This project demonstrates a complete backend-driven booking flow with integrated product thinking, clean APIs, and analytical reasoning through simulated AI/ML logic.
