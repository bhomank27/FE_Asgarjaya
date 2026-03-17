
import React from 'react';
import GuestLayout from '../Layouts/GuestLayout';
import Hero from '../components/Hero';
import Profile from '../components/Profile';
import OrgChart from '../components/OrgChart';
import StatsSection from '../components/StatsSection';
import ADARTSection from '../components/ADARTSection';
import InfoForum from '../components/InfoForum';
import { UserRole } from '../types';

interface HomeProps {
  auth: { user: any | null };
}

const Home: React.FC<HomeProps> = ({ auth }) => {
  return (
    <GuestLayout auth={auth}>
      <Hero />
      <div className="relative">
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent -translate-y-full"></div>
        <Profile />
        <OrgChart />
        <StatsSection />
        <ADARTSection />
        
        {auth.user && (
          <section className="py-8 bg-[#2D5A27] text-white sticky top-16 z-40 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10">
                  <svg className="w-6 h-6 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg">Panel Kendali {auth.user.role === UserRole.SUPER_ADMIN ? 'SuperAdmin' : 'Admin'}</h3>
                  <p className="text-emerald-200 text-sm">Organisasi Asgar Jaya.</p>
                </div>
              </div>
              <button 
                onClick={() => window.location.href = '/dashboard'}
                className="bg-emerald-400 text-emerald-900 px-6 py-2 rounded-xl font-bold hover:bg-white transition shadow-lg"
              >
                Buka Dashboard Portal
              </button>
            </div>
          </section>
        )}

        <InfoForum />
      </div>
    </GuestLayout>
  );
};

export default Home;
