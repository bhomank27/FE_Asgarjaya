
import React, { useEffect } from 'react';
import AdminDashboard from '../components/AdminDashboard';
import { UserRole } from '../types';

interface DashboardProps {
  auth: { user: { role: UserRole } | null };
}

const Dashboard: React.FC<DashboardProps> = ({ auth }) => {
  // Guard Clause: Jika tidak ada session, kembali ke home
  useEffect(() => {
    if (!auth.user) {
      window.location.href = '/';
    }
  }, [auth.user]);

  if (!auth.user) return null;

  const handleLogout = () => {
    // Bersihkan session storage
    sessionStorage.removeItem('asgar_session');
    window.location.href = '/';
  };

  const handleBackToSite = () => {
    window.location.href = '/';
  };

  return (
    <AdminDashboard 
      role={auth.user.role} 
      onLogout={handleLogout} 
      onBackToSite={handleBackToSite} 
    />
  );
};

export default Dashboard;
