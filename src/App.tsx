import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GymProvider } from './contexts/GymContext';
import GymDashboard from './pages/Gym/GymDashboard';
import Calibration from './pages/Gym/Calibration';
import FocusSession from './pages/Gym/FocusSession';
import Dichotomy from './pages/Gym/Dichotomy';
import Header from './components/Header';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  return (
    <GymProvider>
      <Router>
        <div className="flex flex-col w-full min-h-screen overflow-hidden">
          <Header />
          <main className="flex-grow w-full relative pt-12 pb-24 overflow-y-auto hide-scrollbar">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" />} />
              <Route path="/dashboard" element={<GymDashboard />} />
              <Route path="/calibration" element={<Calibration />} />
              <Route path="/focus" element={<FocusSession />} />
              <Route path="/dichotomy" element={<Dichotomy />} />
            </Routes>
          </main>
          <BottomNav />
        </div>
      </Router>
    </GymProvider>
  );
};

export default App;
