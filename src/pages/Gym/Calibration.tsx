import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGym } from '../../contexts/GymContext';
import { motion, AnimatePresence } from 'framer-motion';

const Calibration: React.FC = () => {
  const { completeCalibration } = useGym();
  const navigate = useNavigate();
  const [isPulsing, setIsPulsing] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [sequence, setSequence] = useState(1);

  const triggerPulse = useCallback(() => {
    const delay = Math.random() * 3000 + 2000;
    setTimeout(() => {
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 2000);
    }, delay);
  }, []);

  useEffect(() => {
    triggerPulse();
  }, [triggerPulse, sequence]);

  const handleTap = () => {
    if (isPulsing) {
      setFeedback("Captured.");
      setProgress(prev => prev + 25);
      if (progress >= 75) {
        completeCalibration(98.2 + Math.random() );
        setTimeout(() => navigate('/dashboard'), 1000);
      } else {
        setSequence(prev => prev + 1);
      }
    } else {
      setFeedback("Impulsive. Focus.");
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-between p-12 relative overflow-hidden">
      {/* Background Vignette */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.4)_100%)]"></div>

      <header className="w-full flex justify-center opacity-20">
        <h2 className="text-[10px] tracking-[0.5em] uppercase font-light">Synchronization Ritual</h2>
      </header>

      <main className="flex-1 w-full flex flex-col items-center justify-center z-10">
        <div className="relative cursor-pointer" onClick={handleTap}>
          {/* Pulsing rings */}
          <AnimatePresence>
            {isPulsing && (
              <motion.div
                initial={{ scale: 0, opacity: 0.5 }}
                animate={{ scale: 3, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border border-primary/40"
              />
            )}
          </AnimatePresence>
          
          {/* Central Dot */}
          <motion.div 
            animate={{ 
              scale: isPulsing ? [1, 1.2, 1] : 1,
              backgroundColor: isPulsing ? '#ffffff' : '#444444'
            }}
            className="w-4 h-4 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          />
        </div>

        <div className="mt-24 text-center">
          <p className="text-primary/40 text-[11px] uppercase tracking-[0.4em] mb-4">
            {feedback || "Frequency scan in progress"}
          </p>
          <p className="text-secondary/60 text-sm italic font-light max-w-[200px] leading-relaxed">
            Tap the element only when it breathes.
          </p>
        </div>
      </main>

      <footer className="w-full space-y-8 opacity-20">
        <div className="h-[1px] w-full bg-outline-variant">
          <motion.div 
            animate={{ width: `${progress}%` }}
            className="h-full bg-primary"
          />
        </div>
        <div className="flex justify-between text-[8px] tracking-tighter uppercase font-mono">
          <span>Buffer Seq: {sequence.toString().padStart(2, '0')}</span>
          <span>Stability: {(95 + progress/20).toFixed(1)}%</span>
        </div>
      </footer>
    </div>
  );
};

export default Calibration;
