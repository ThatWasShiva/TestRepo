import React, { createContext, useContext, useState, useEffect } from 'react';

interface GymState {
  streak: number;
  scrollFeetSaved: number;
  lastSessionDate: string | null;
  stabilityScore: number;
}

interface GymContextType {
  state: GymState;
  completeCalibration: (score: number) => void;
  addSessionData: (feet: number) => void;
  resetProgress: () => void;
}

const GymContext = createContext<GymContextType | undefined>(undefined);

export const GymProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GymState>(() => {
    const saved = localStorage.getItem('gym-state');
    return saved ? JSON.parse(saved) : {
      streak: 7, // Initial seed for demo
      scrollFeetSaved: 142,
      lastSessionDate: new Date().toISOString().split('T')[0],
      stabilityScore: 98.2
    };
  });

  useEffect(() => {
    localStorage.setItem('gym-state', JSON.stringify(state));
  }, [state]);

  const completeCalibration = (score: number) => {
    setState(prev => ({
      ...prev,
      stabilityScore: score,
      lastSessionDate: new Date().toISOString().split('T')[0]
    }));
  };

  const addSessionData = (feet: number) => {
    setState(prev => ({
      ...prev,
      scrollFeetSaved: prev.scrollFeetSaved + feet
    }));
  };

  const resetProgress = () => {
    setState({
      streak: 0,
      scrollFeetSaved: 0,
      lastSessionDate: null,
      stabilityScore: 0
    });
  };

  return (
    <GymContext.Provider value={{ state, completeCalibration, addSessionData, resetProgress }}>
      {children}
    </GymContext.Provider>
  );
};

export const useGym = () => {
  const context = useContext(GymContext);
  if (!context) throw new Error('useGym must be used within GymProvider');
  return context;
};
