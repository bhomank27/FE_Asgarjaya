import React, { useState, useCallback, useEffect } from 'react';
import { UserRole } from '@/types';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import Profile from '@/components/home/Profile';
import OrgChart from '@/components/home/OrgChart';
import StatsSection from '@/components/home/StatsSection';
import ADARTSection from '@/components/home/ADARTSection';
import InfoForum from '@/components/home/InfoForum';
import Footer from '@/components/layout/Footer';
import LoginPortalPage from '@/components/auth/LoginPortalPage';
import AdminDashboard from '@/components/admin/AdminDashboard';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(() => {
    const saved = sessionStorage.getItem('asgar_role');
    return (saved as UserRole) || UserRole.VISITOR;
  });

  const [view, setView] = useState<'landing' | 'dashboard' | 'portal'>('landing');

  // Logic untuk mendeteksi "Secret Path"
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#/portal-asgar-jaya') {
        setView('portal');
      } else if (window.location.hash === '#/dashboard' && role !== UserRole.VISITOR) {
        setView('dashboard');
      } else {
        setView('landing');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Check initial hash
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [role]);

  const handleLoginSuccess = (newRole: UserRole) => {
    setRole(newRole);
    sessionStorage.setItem('asgar_role', newRole);
    window.location.hash = '#/dashboard';
  };

  const handleLogout = () => {
    setRole(UserRole.VISITOR);
    sessionStorage.removeItem('asgar_role');
    window.location.hash = '';
    setView('landing');
  };

  const scrollToSection = useCallback(
    (id: string) => {
      if (view !== 'landing') {
        window.location.hash = '';
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
        }, 100);
        return;
      }
      const element = document.getElementById(id);
      if (element) window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
    },
    [view]
  );

  // View: Secret Portal Login
  if (view === 'portal' && role === UserRole.VISITOR) {
    return <LoginPortalPage onLoginSuccess={handleLoginSuccess} onCancel={() => (window.location.hash = '')} />;
  }

  // View: Admin Dashboard
  if (view === 'dashboard' && role !== UserRole.VISITOR) {
    return <AdminDashboard role={role} onLogout={handleLogout} onBackToSite={() => (window.location.hash = '')} />;
  }

  // View: Public Landing Page
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Admin Quick Bar - Only shows if already logged in */}
      {role !== UserRole.VISITOR && (
        <div className="bg-asgar-carbon text-white py-2 px-6 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] sticky top-0 z-[60]">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Sesi Aktif: {role}</span>
          </div>
          <button
            onClick={() => (window.location.hash = '#/dashboard')}
            className="hover:text-asgar-accent transition"
            aria-label="Return to admin dashboard"
          >
            Kembali ke Dashboard →
          </button>
        </div>
      )}

      <Navbar
        currentRole={role}
        onLogout={handleLogout}
        onDashboardClick={() => (window.location.hash = '#/dashboard')}
        scrollTo={scrollToSection}
      />

      <main>
        <Hero />
        <div className="relative">
          <Profile />
          <OrgChart />
          <StatsSection />
          <ADARTSection />
          <InfoForum />
        </div>
      </main>

      <Footer />

      {/* Secret Trigger Tip (Hidden in console or special combination) */}
      <div className="hidden">Gunakan #/portal-asgar-jaya untuk masuk ke panel pengurus</div>
    </div>
  );
};

export default App;
