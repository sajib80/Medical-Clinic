import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext.js';
import { BookingProvider } from './context/BookingContext.js';
import { ThemeProvider } from './context/ThemeContext.js';
import { Navbar } from './components/Navbar.js';
import { Footer } from './components/Footer.js';
import { SymptomAssistantModal } from './components/SymptomAssistantModal.js';
import { BookingView } from './views/BookingView.js';

import { HomeView } from './views/HomeView.js';
import { DoctorsView } from './views/DoctorsView.js';
import { DoctorDetailView } from './views/DoctorDetailView.js';
import { ServicesView } from './views/ServicesView.js';
import { HealthLibraryView } from './views/HealthLibraryView.js';
import { ContactView } from './views/ContactView.js';
import { PatientDashboard } from './views/PatientDashboard.js';
import { AdminDashboard } from './views/AdminDashboard.js';
import { Doctor } from './types/index.js';

export function AppContent() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const handleSelectDoctor = (doc: Doctor) => {
    setSelectedDoctor(doc);
    setCurrentView('doctor-detail');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans flex flex-col justify-between selection:bg-sky-500 selection:text-white transition-colors duration-300">
      <div>
        <Navbar currentView={currentView} setCurrentView={setCurrentView} />

        <main className="transition-all duration-300">
          {currentView === 'home' && (
            <HomeView
              setCurrentView={setCurrentView}
              onSelectDoctor={handleSelectDoctor}
            />
          )}

          {currentView === 'doctors' && (
            <DoctorsView onSelectDoctor={handleSelectDoctor} />
          )}

          {currentView === 'doctor-detail' && selectedDoctor && (
            <DoctorDetailView
              doctor={selectedDoctor}
              onBack={() => setCurrentView('doctors')}
            />
          )}

          {currentView === 'services' && <ServicesView />}

          {currentView === 'health-library' && <HealthLibraryView />}

          {currentView === 'contact' && <ContactView />}

          {currentView === 'patient-dashboard' && <PatientDashboard />}

          {currentView === 'doctor-portal' && <PatientDashboard />}

          {currentView === 'admin-dashboard' && <AdminDashboard />}
        </main>
      </div>

      <Footer setCurrentView={setCurrentView} />

      {/* Global Modals */}
      <SymptomAssistantModal />
      <BookingView />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BookingProvider>
          <AppContent />
        </BookingProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

