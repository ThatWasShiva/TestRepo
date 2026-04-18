import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const Header: React.FC = () => {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';

  return (
    <header className="fixed top-0 left-0 w-full z-100 glass flex justify-between items-center px-10 border-b border-outline-variant" style={{ height: 'var(--header-height)' }}>
      <Link to="/dashboard" className="flex items-center gap-4">
        <span className="material-symbols-outlined text-primary">blur_on</span>
        <h1 className="text-sm tracking-widest font-light uppercase text-primary">The Void</h1>
      </Link>
      
      <div className="flex items-center gap-10">
        <nav className="flex gap-10">
          <Link to="/dashboard" className={`label-small transition-opacity ${isDashboard ? 'opacity-100' : 'opacity-30'}`}>Void</Link>
          <Link to="/calibration" className="label-small opacity-30 hover:opacity-100 transition-opacity">Drift</Link>
          <Link to="/dichotomy" className="label-small opacity-30 hover:opacity-100 transition-opacity">Shake</Link>
        </nav>
        <span className="material-symbols-outlined text-primary opacity-30 cursor-pointer text-xl">account_circle</span>
      </div>
    </header>
  );
};

export default Header;
