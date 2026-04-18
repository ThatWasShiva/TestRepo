import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const navItems = [
    { icon: 'adjust', label: 'Void', path: '/dashboard' },
    { icon: 'grain', label: 'Drift', path: '/calibration' },
    { icon: 'timer', label: 'Pulse', path: '/focus' },
    { icon: 'flare', label: 'Shake', path: '/dichotomy' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-100 glass flex justify-around items-center px-8 border-t border-outline-variant md:hidden" style={{ height: 'var(--nav-height)' }}>
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => 
            `flex flex-col items-center justify-center gap-2 flex-1 h-full transition-all ${
              isActive ? 'text-primary' : 'text-outline opacity-30'
            }`
          }
        >
          <span className="material-symbols-outlined text-[26px]">
            {item.icon}
          </span>
          <span className="label-small mt-1">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
