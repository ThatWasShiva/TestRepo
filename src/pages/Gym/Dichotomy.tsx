import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Dichotomy: React.FC = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (choice: string) => {
    setSelected(choice);
    setTimeout(() => {
      navigate('/focus');
    }, 2500);
  };

  return (
    <div className="h-full w-full flex flex-col md:flex-row relative z-10 overflow-hidden bg-black">
      {/* Visual Instruction Overlay */}
      <div className="absolute inset-0 flex flex-center z-20" style={{ pointerEvents: 'none' }}>
        <div className="px-10 py-5 glass border border-outline-variant" style={{ transform: 'rotate(-2deg)' }}>
          <p className="text-primary opacity-70 text-xs tracking-widest uppercase font-light italic">
            Select a Path of Least Entropy
          </p>
        </div>
      </div>

      {/* Choice A: THE VOID I - STONE */}
      <motion.button 
        whileHover={{ flex: 1.5 }}
        onClick={() => handleSelect('MONOLITH')}
        className="relative flex-1 h-full flex flex-center overflow-hidden bg-surface-lowest"
      >
        <div className="flex flex-col items-center gap-6 z-10 p-8">
          <span className="label-small opacity-10">Sequence 01</span>
          <h2 className="text-5xl md:text-8xl font-black tracking-tight text-primary">STONE</h2>
          <div className="w-16 h-[1px] bg-primary opacity-20 mt-12" />
        </div>
      </motion.button>

      {/* Choice B: THE VOID II - WATER */}
      <motion.button 
        whileHover={{ flex: 1.5 }}
        onClick={() => handleSelect('STREAM')}
        className="relative flex-1 h-full flex flex-center overflow-hidden bg-surface-lowest border-t md:border-t-0 md:border-l border-outline-variant"
      >
         <div className="flex flex-col items-center gap-6 z-10 p-8">
          <span className="label-small opacity-10">Sequence 02</span>
          <h2 className="text-5xl md:text-8xl font-black tracking-tight text-primary">WATER</h2>
          <div className="w-16 h-[1px] bg-primary opacity-20 mt-12" />
        </div>
      </motion.button>

      {/* Selection Finality Overlay */}
      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-100 bg-black flex flex-col items-center justify-center gap-6"
          >
            <div className="w-12 h-12 border border-primary border-t-0 rounded-full opacity-20" style={{ animation: 'orb-pulse 2s infinite' }} />
            <p className="label-small opacity-50">Aligning Frequency</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dichotomy;
