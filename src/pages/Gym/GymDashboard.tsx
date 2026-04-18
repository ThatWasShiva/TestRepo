import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGym } from '../../contexts/GymContext';
import { motion } from 'framer-motion';

const GymDashboard: React.FC = () => {
  const { state } = useGym();
  const navigate = useNavigate();

  return (
    <div className="min-h-full w-full flex flex-col items-center justify-between p-8 py-12 md:py-24 bg-surface">
      {/* Top Stat Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl text-center flex flex-col items-center gap-6"
      >
        <div className="flex items-center gap-2 opacity-40">
          <span className="label-small text-primary">Focus Metric</span>
          <span className="material-symbols-outlined text-sm">blur_on</span>
        </div>
        <div className="relative">
          <h2 className="text-4xl md:text-6xl font-light leading-tight text-primary">
            Saved <span className="font-bold italic">{state.scrollFeetSaved} ft</span> of human attention.
          </h2>
          <div className="mt-8 flex items-center justify-center gap-3 opacity-30">
            <span className="material-symbols-outlined text-lg">architecture</span>
            <p className="label-small">Equivalent: A digital studio floor</p>
          </div>
        </div>
      </motion.section>

      {/* Center Element (The Orb) */}
      <section className="flex flex-center relative my-16 md:my-24">
        <div className="flex-center relative">
          {/* Using grayscale borders only */}
          <div className="absolute orb-bg" style={{ width: '400px', height: '400px', borderColor: 'rgba(255,255,255,0.05)' }}></div>
          <div className="absolute orb-bg" style={{ width: '340px', height: '340px', borderColor: 'rgba(255,255,255,0.1)', animationDelay: '2s' }}></div>
          
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-64 h-64 flex flex-center flex-col glass border-outline-variant rounded-full z-10 shadow-black"
          >
            <span className="text-8xl font-black tracking-tight text-primary">{state.streak}</span>
            <span className="label-small mt-2">Streak</span>
          </motion.div>
        </div>
      </section>

      {/* Primary CTA */}
      <section className="w-full max-w-sm">
        <button 
          onClick={() => navigate('/calibration')}
          className="btn-primary w-full shadow-black"
        >
          Ascend
        </button>
        <p className="text-center mt-8 label-small opacity-20">
          Node: 0x4812 • Tracking Active
        </p>
      </section>
    </div>
  );
};

export default GymDashboard;
