# 💊 Medicine Reminder System

A professional, AI-powered healthcare application designed to ensure drug adherence through smart reminders, predictive analytics, and automated prescription scanning.

---

## 🚀 Technologies Used

- **Frontend**: ⚛️ React.js, JavaScript, CSS3
- **Backend**: 🐍 Python Flask
- **AI/ML**: 🧠 Machine Learning for missed dose prediction (Scikit-learn), Google Gemini 1.5 Flash for OCR
- **OCR**: 📷 Optical Character Recognition to extract medicine details from images
- **Database**: 🗄️ MySQL
- **APIs**:
  - 💬 **Twilio API**: WhatsApp Notifications for reminders and caregiver alerts
  - 🤖 **Google Gemini API**: Advanced medical OCR for prescription scanning
  - 📧 **Gmail SMTP**: Email alerts for adherence tracking

---

## ✨ Features

- **📅 Medicine Reminder System**: Personalized scheduling for all your medications.
- **📷 OCR-based Prescription Scanner**: Scan your prescription with one click; AI handles the rest by extracting medicine names, dosages, and timings.
- **🤖 AI-based Missed Dose Prediction**: Advanced risk modeling to predict and prevent future missed doses.
- **🔔 Notifications**: Real-time alerts via **WhatsApp** and **Email** to keep you on schedule.
- **📊 Smart Dashboard**: Comprehensive tracking of your medicine intake history and adherence scores.
- **🏥 Caregiver Alerts**: Automatic WhatsApp notifications to family members if multiple doses are missed.

---

## 🛠️ Setup & Installation

### Prerequisites
- Node.js & npm (for React)
- Python 3.x (for Flask)
- MySQL Server
- Twilio Account & Gemini API Key

### Backend Setup
1. Navigate to `src/Backend/`.
2. Create a `.env` file from the placeholder instructions (see `.env` for keys needed).
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the Flask server:
   ```bash
   python app.py
   ```

### Frontend Setup
1. Navigate to the root directory `medreminder-web/`.
2. Install Node modules:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```

---

## 🔒 Security
- This project uses environment variables (`.env`) to store all sensitive data and API keys safely.
- All database credentials and third-party tokens are excluded from version control for production safety.

---

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.
