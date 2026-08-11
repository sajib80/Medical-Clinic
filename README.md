# CarePulse - Modern Healthcare & Medical Intelligence Platform

CarePulse is a full-stack digital health application combining AI-powered symptom analysis, real-time clinical medication databases, global health observatory analytics, and an integrated doctor booking management system.

---

## 🌟 Key Features

### 🩺 1. AI-Powered Symptom Triage Assistant
- **Gemini 2.5 Flash Integration**: Real-time structured symptom assessment using Google's `@google/genai` SDK.
- **Clinical Categorization**: Evaluates severity level (Mild, Moderate, Severe, Critical Emergency), flags emergency red flags, suggests relevant clinical specialties, and recommends immediate action steps.

### 💊 2. openFDA Medication Safety Library
- **Official openFDA Dataset Integration**: Search U.S. Food & Drug Administration monographs for active ingredients, indications, dosages, and contraindications.
- **Black Box & High-Alert Badges**: Automatic visual alert badges for medications with critical FDA Black Box Warnings or high-priority safety alerts.
- **In-App Printable Monograph**: Printable medication safety leaflets formatted for easy patient reference.
- **Recent Searches Persistence**: Local storage persistence for recent drug searches with quick re-query chips and history controls.

### 📊 3. WHO Global Health Observatory Visualizer
- **Recharts Data Visualization**: Interactive multi-series charts displaying public health metrics from the World Health Organization (WHO).
- **Public Health Trends**: Visualizes global life expectancy, childhood immunization rates (DTP3, Measles, Polio, HepB, HPV), Universal Health Coverage (UHC) indices, and under-5 mortality rates.

### 📅 4. Doctor Directory & Appointment Booking
- **Specialty & Location Filtering**: Browse credentialed healthcare providers by specialty, rating, or location.
- **Integrated Patient Booking**: Choose appointment slots, attach consultation notes, and simulate payment workflows with instant appointment confirmation.

### 🗺️ 5. Interactive Clinic Map & Geocoding
- **Leaflet OpenStreetMap Integration**: Interactive map for locating clinic facilities with OpenStreetMap Nominatim geocoding.

### 👤 6. Patient & Admin Dashboards
- **Patient Dashboard**: Track upcoming appointments, view electronic prescriptions, and access lab reports.
- **Admin Management**: Administrative overview for managing doctor schedules, appointments, and patient inquiries.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide React Icons, Motion (Framer Motion), Recharts, Leaflet.
- **Backend**: Node.js, Express, Vite middleware mode, ESBuild CommonJS bundle.
- **AI Engine**: Google Gen AI SDK (`@google/genai`) with Gemini models.
- **External Data APIs**: U.S. openFDA API, WHO Global Health Observatory API, MedlinePlus Health Topics, OpenStreetMap Nominatim API.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Environment Setup
Create a `.env` or set environment variables in your environment:
```env
# Server-side Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here
```

### Installation & Execution
```bash
# Install dependencies
npm install

# Start the full-stack development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## 📁 Project Structure

```
├── server.ts                  # Express backend server with Vite middleware & API routes
├── src/
│   ├── backend/               # Server-side services
│   │   ├── geminiService.ts   # Gemini Gen AI symptom analysis handler
│   │   ├── externalApis.ts    # openFDA, WHO, Medline, Nominatim API proxies
│   │   └── db.ts              # In-memory database & storage engine
│   ├── components/            # Reusable UI components
│   │   ├── OpenFdaSearch.tsx  # openFDA medication search & safety alerts
│   │   ├── WhoHealthCharts.tsx# Recharts WHO health trend visualizer
│   │   ├── SymptomAssistantModal.tsx # AI symptom checker modal
│   │   ├── LeafletMap.tsx     # Interactive OpenStreetMap component
│   │   └── Navbar.tsx & Footer.tsx
│   ├── views/                 # Core application screens
│   │   ├── HomeView.tsx
│   │   ├── DoctorsView.tsx
│   │   ├── HealthLibraryView.tsx
│   │   ├── BookingView.tsx
│   │   ├── PatientDashboard.tsx
│   │   └── AdminDashboard.tsx
│   ├── context/               # React Context state managers (Auth, Booking)
│   └── types/                 # TypeScript interfaces and data models
└── package.json
```

---

## ⚠️ Medical Disclaimer

CarePulse and its AI Symptom Assistant provide information for educational reference and clinical triage guidance only. It is **not** a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of a qualified healthcare provider with any medical questions. In case of a medical emergency, call emergency services immediately.
