import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { AuthProvider } from './context/AuthContext';
import { NavigationProvider } from './context/NavigationContext';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import EmergencyModal from './components/emergency/EmergencyModal';

import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import EmergencyPage from './pages/EmergencyPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';

const AppContent: React.FC = () => {
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-950 text-slate-100">
      <Navbar onOpenEmergency={() => setIsEmergencyOpen(true)} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <EmergencyModal isOpen={isEmergencyOpen} onClose={() => setIsEmergencyOpen(false)} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ThemeProvider>
        <AccessibilityProvider>
          <AuthProvider>
            <NavigationProvider>
              <AppContent />
            </NavigationProvider>
          </AuthProvider>
        </AccessibilityProvider>
      </ThemeProvider>
    </Router>
  );
};

export default App;
