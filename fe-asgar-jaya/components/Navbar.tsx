
import React, { useState, useEffect } from 'react';
import { UserRole } from '../types';

interface NavbarProps {
  currentRole: UserRole;
  onLogout: () => void;
  onDashboardClick: () => void;
  scrollTo: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentRole, onLogout, onDashboardClick, scrollTo }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isAuth = currentRole !== UserRole.VISITOR;

  return (
    <nav className={`fixed left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'top-0 bg-asgar-primary shadow-lg py-3' : 'top-0 md:top-4 bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => scrollTo('hero')}>
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-extrabold text-asgar-primary shadow-md group-hover:rotate-12 transition-transform">AJ</div>
          <span className="font-extrabold text-xl text-white tracking-tighter uppercase">Asgar Jaya</span>
        </div>

        <div className="hidden md:flex space-x-10 text-white font-semibold text-[11px] uppercase tracking-[0.2em]">
          <button onClick={() => scrollTo('profile')} className="hover:text-asgar-accent transition">Profil</button>
          <button onClick={() => scrollTo('structure')} className="hover:text-asgar-accent transition">Struktur</button>
          <button onClick={() => scrollTo('stats')} className="hover:text-asgar-accent transition">Statistik</button>
          <button onClick={() => scrollTo('info')} className="hover:text-asgar-accent transition">Informasi</button>
        </div>

        <div className="flex items-center space-x-4">
          {isAuth ? (
            <div className="flex items-center space-x-3">
              <button onClick={onDashboardClick} className="bg-white text-asgar-primary px-5 py-2.5 rounded-xl text-[10px] font-extrabold uppercase tracking-widest shadow-xl hover:bg-asgar-accent transition">Dashboard</button>
              <button onClick={onLogout} className="bg-red-500/20 text-white border border-white/20 p-2.5 rounded-xl hover:bg-red-500/40 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
              </button>
            </div>
          ) : (
            /* Login button removed to satisfy "Hidden Portal" requirement */
            <div className="w-10 h-10"></div> 
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
