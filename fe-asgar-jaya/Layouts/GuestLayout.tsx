
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { UserRole } from '../types';

interface GuestLayoutProps {
  children: React.ReactNode;
  auth: { user: any | null };
}

const GuestLayout: React.FC<GuestLayoutProps> = ({ children, auth }) => {
  // Removed unused state for deprecated LoginModal

  const handleLogout = () => {
    sessionStorage.removeItem('asgar_session');
    window.location.href = '/'; 
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 
        Fixing type error on line 32: 
        1. Removed onLoginClick as it is not defined in NavbarProps (Hidden Portal requirement).
        2. Wrapped window.location.href assignment in braces to ensure onDashboardClick returns void instead of string.
      */}
      <Navbar 
        currentRole={auth.user ? auth.user.role : UserRole.VISITOR} 
        onLogout={handleLogout}
        onDashboardClick={() => { window.location.href = '/dashboard'; }}
        scrollTo={scrollToSection} 
      />
      
      <main>{children}</main>

      <Footer />

      {/* Removed deprecated LoginModal component which is exported as null */}
    </div>
  );
};

export default GuestLayout;
