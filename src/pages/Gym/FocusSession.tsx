import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const FocusSession: React.FC = () => {
  const navigate = useNavigate();
  const [seconds, setSeconds] = useState(300); // 5 minutes
  const isActive = true;

  useEffect(() => {
    let interval: any = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds(s => s - 1);
      }, 1000);
    } else if (seconds === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const formatTime = (s: number) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const quotes = [
    "The void is not empty. It is full of the potential you reclaimed.",
    "Attention is the only currency that matters.",
    "Silence is the most expensive luxury in a noisy world.",
    "In the absence of distraction, you are finally present."
  ];

  const currentQuote = quotes[Math.floor((seconds / 60) % quotes.length)];

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-8 bg-black relative overflow-hidden">
      {/* Background Pulse */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white/[0.02] orb-bg" />
      </div>

      <header className="fixed top-12 w-full flex justify-center opacity-20 z-10">
        <p className="text-[10px] tracking-[1em] uppercase font-light">Existence In Progress</p>
      </header>

      <main className="relative flex flex-col items-center z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="text-[120px] md:text-[180px] font-thin tracking-tighter text-primary leading-none mb-4">
            {formatTime(seconds)}
          </div>
          <p className="text-[10px] tracking-[0.5em] opacity-30 uppercase font-light">Elapsed Infinity</p>
        </motion.div>

        <motion.div 
          key={currentQuote}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 2 }}
          className="mt-24 text-center max-w-xs"
        >
          <p className="text-sm italic font-light leading-relaxed">"{currentQuote}"</p>
          <div className="mt-8 mx-auto w-8 h-[1px] bg-outline-variant opacity-20" />
        </motion.div>
      </main>

      <footer className="fixed bottom-32 w-full flex justify-center z-20">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex flex-col items-center gap-4 group opacity-40 hover:opacity-100 transition-all duration-700"
        >
          <div className="w-1.5 h-1.5 bg-primary rounded-full group-hover:scale-[8] transition-all duration-500" />
          <span className="text-[10px] tracking-[0.4em] uppercase font-light">End Session</span>
        </button>
      </footer>
    </div>
  );
};

export default FocusSession;
