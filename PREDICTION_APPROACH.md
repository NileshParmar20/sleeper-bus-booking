# 🤖 Booking Confirmation Prediction – Approach

## 🎯 Objective
Predict the **probability (%) of booking confirmation** based on historical booking behavior and seat availability.

---

## 📊 Approach Overview

The prediction system is **mock / simulated**, designed to demonstrate analytical thinking rather than real-world ML deployment.

---

## 🧠 Model Choice (Proposed)

**Random Forest Classifier**

### Why Random Forest?
- Handles non-linear patterns
- Robust against noisy data
- Works well with mixed features
- Provides feature importance

Alternative models considered:
- Logistic Regression
- XGBoost
- Neural Networks

---

## 🗂 Mock Dataset

- **Size:** 10,000 records (simulated)
- **Period:** Jan 2024 – Dec 2025

### Key Features
- Days before journey
- Seat availability
- Number of seats requested
- Booking time
- Route distance
- Weekend / holiday flags

### Target Variable
- `booking_confirmed` (0 / 1)

---

## 🔬 Feature Engineering

- Urgency score
- Availability ratio
- Peak hour indicator
- Route popularity score

---

## 🏋️ Training Methodology (Simulated)

1. Dataset generation using Python
2. Train-test split (80/20)
3. Random Forest training
4. Evaluation using accuracy, F1-score

---

## 📈 Model Performance (Mock Results)

| Metric | Value |
|------|------|
Accuracy | 91.8% |
F1-Score | 91.5% |
ROC-AUC | 0.94 |

---

## 🔮 Prediction Output

```json
{
  "confirmation_probability": 87.5,
  "confidence_level": "high",
  "recommendation": "Proceed with booking"
}
