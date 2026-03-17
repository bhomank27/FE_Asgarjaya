
import React, { useState } from 'react';
import { UserRole } from '@/types';
import { DUMMY_CREDENTIALS } from '@/utils/constants';

interface LoginPortalPageProps {
  onLoginSuccess: (role: UserRole) => void;
  onCancel: () => void;
}

const LoginPortalPage: React.FC<LoginPortalPageProps> = ({ onLoginSuccess, onCancel }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      if (username === DUMMY_CREDENTIALS.SUPER_ADMIN.username && password === DUMMY_CREDENTIALS.SUPER_ADMIN.password) {
        onLoginSuccess(UserRole.SUPER_ADMIN);
      } else if (username === DUMMY_CREDENTIALS.ADMIN.username && password === DUMMY_CREDENTIALS.ADMIN.password) {
        onLoginSuccess(UserRole.ADMIN);
      } else {
        setError('Akses ditolak. Kredensial tidak terdaftar dalam sistem keamanan kami.');
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-asgar-carbon flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-asgar-primary rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-asgar-accent rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-[440px] relative z-10">
        <div className="text-center mb-10">
          <div 
            onClick={onCancel}
            className="w-20 h-20 bg-asgar-primary rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-2xl border border-white/10 cursor-pointer hover:scale-105 transition-transform"
          >
            <span className="text-2xl font-black text-white">AJ</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight uppercase mb-2">Internal Portal</h1>
          <p className="text-asgar-light/60 text-[10px] font-bold uppercase tracking-[0.3em]">Restricted Access Area</p>
        </div>

        <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl text-[11px] font-bold animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  <span>{error}</span>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black text-asgar-light/40 uppercase tracking-widest ml-2">Secure ID</label>
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:border-asgar-accent focus:bg-white/10 outline-none transition-all font-semibold"
                placeholder="Username"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-asgar-light/40 uppercase tracking-widest ml-2">Access Key</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 focus:border-asgar-accent focus:bg-white/10 outline-none transition-all font-semibold"
                placeholder="••••••••"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-asgar-primary hover:bg-asgar-accent hover:text-asgar-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.25em] transition-all shadow-xl active:scale-95 flex items-center justify-center space-x-3"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  <span>Authorize Access</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center space-y-4">
             <div className="flex items-center space-x-2 text-[9px] font-bold text-white/20 uppercase tracking-widest">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" /></svg>
                <span>Encrypted Terminal End-to-End</span>
             </div>
             <button onClick={onCancel} className="text-[10px] text-white/40 hover:text-white font-bold uppercase tracking-widest transition">
                Return to Public Site
             </button>
          </div>
        </div>

        <p className="mt-10 text-center text-white/20 text-[9px] font-medium leading-loose">
          PERINGATAN: Sistem ini dipantau. Akses tanpa izin adalah pelanggaran kebijakan internal organisasi Asgar Jaya. Seluruh aktivitas log akan dicatat.
        </p>
      </div>
    </div>
  );
};

export default LoginPortalPage;
