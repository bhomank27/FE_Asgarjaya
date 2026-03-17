
import React, { useState, useRef } from 'react';
import { UserRole } from '../types';

interface AdminDashboardProps {
  role: UserRole;
  onLogout: () => void;
  onBackToSite: () => void;
}

interface MemberData {
  id: string;
  name: string;
  job: string;
  birthPlace: string;
  birthDate: string;
}

interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  image?: string;
}

interface EventItem {
  id: string;
  name: string;
  date: string;
  location: string;
  image?: string;
}

interface SocialMedia {
  instagram: string;
  facebook: string;
  twitter: string;
  youtube: string;
}

interface AdminAccount {
  id: string;
  username: string;
  email: string;
  role: string;
  dateJoined: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ role, onLogout, onBackToSite }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [contentSubTab, setContentSubTab] = useState<'berita' | 'acara' | 'sosmed'>('berita');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isContentModalOpen, setIsContentModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  
  // States for Data
  const [members, setMembers] = useState<MemberData[]>([
    { id: 'AG-001', name: 'H. Ahmad Syarif', job: 'PNS', birthPlace: 'Garut', birthDate: '1975-05-12' },
    { id: 'AG-002', name: 'Drs. Bambang Sudarso', job: 'Wiraswasta', birthPlace: 'Bandung', birthDate: '1980-11-20' },
  ]);

  const [news, setNews] = useState<NewsItem[]>([
    { id: 'N-1', title: 'Silaturahmi Akbar Garut 2024', category: 'Undangan', date: '2024-10-15', image: 'https://picsum.photos/seed/news1/400/200' },
  ]);

  const [events, setEvents] = useState<EventItem[]>([
    { id: 'E-1', name: 'Rapat Tahunan Pengurus', date: '2024-11-01', location: 'Kantor Pusat Asgar', image: 'https://picsum.photos/seed/event1/400/200' },
  ]);

  const [admins, setAdmins] = useState<AdminAccount[]>([
    { id: 'ADM-1', username: 'admin', email: 'asgar-staff@mail.com', role: 'Admin', dateJoined: '2024-01-10' },
    { id: 'ADM-2', username: 'bambang_asgar', email: 'bambang@mail.com', role: 'Admin', dateJoined: '2024-02-15' },
  ]);

  const [sosmed, setSosmed] = useState<SocialMedia>({
    instagram: 'https://instagram.com/asgarjaya',
    facebook: 'https://facebook.com/asgarjaya.official',
    twitter: 'https://twitter.com/asgarjaya',
    youtube: 'https://youtube.com/asgarjaya'
  });

  // Forms States
  const [formData, setFormData] = useState<MemberData>({ id: '', name: '', job: '', birthPlace: '', birthDate: '' });
  const [newsForm, setNewsForm] = useState({ title: '', category: 'Berita', image: '' });
  const [eventForm, setEventForm] = useState({ name: '', date: '', location: '', image: '' });
  const [adminForm, setAdminForm] = useState({ username: '', email: '', password: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'news' | 'event') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'news') setNewsForm(prev => ({ ...prev, image: reader.result as string }));
        else setEventForm(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    setMembers(prev => [...prev, formData]);
    setFormData({ id: '', name: '', job: '', birthPlace: '', birthDate: '' });
    setIsModalOpen(false);
  };

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: NewsItem = {
      id: `N-${news.length + 1}`,
      title: newsForm.title,
      category: newsForm.category,
      date: new Date().toISOString().split('T')[0],
      image: newsForm.image || 'https://picsum.photos/seed/default/400/200'
    };
    setNews(prev => [newItem, ...prev]);
    setNewsForm({ title: '', category: 'Berita', image: '' });
    setIsContentModalOpen(false);
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: EventItem = {
      id: `E-${events.length + 1}`,
      name: eventForm.name,
      date: eventForm.date,
      location: eventForm.location,
      image: eventForm.image || 'https://picsum.photos/seed/default/400/200'
    };
    setEvents(prev => [newItem, ...prev]);
    setEventForm({ name: '', date: '', location: '', image: '' });
    setIsContentModalOpen(false);
  };

  const handleAddAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    const newAdmin: AdminAccount = {
      id: `ADM-${admins.length + 1}`,
      username: adminForm.username,
      email: adminForm.email,
      role: 'Admin',
      dateJoined: new Date().toISOString().split('T')[0]
    };
    setAdmins(prev => [...prev, newAdmin]);
    setAdminForm({ username: '', email: '', password: '' });
    setIsAdminModalOpen(false);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    )},
    { id: 'members', label: 'Data Anggota', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    )},
    { id: 'content', label: 'Kelola Konten', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l5 5v11a2 2 0 01-2 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 4v5h5" />
      </svg>
    )},
    { id: 'forum', label: 'Manajemen Forum', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    )},
    { id: 'users', label: role === UserRole.SUPER_ADMIN ? 'Kelola User' : 'Profil Admin', icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )},
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'members':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold text-asgar-carbon">Manajemen Anggota</h2>
                <p className="text-asgar-carbon/60">Total terdaftar: {members.length} Anggota</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-asgar-primary text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-asgar-accent hover:text-asgar-primary transition flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                <span>Tambah Anggota Baru</span>
              </button>
            </div>

            <div className="bg-white rounded-[32px] shadow-sm border border-asgar-light overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-asgar-light/20 text-asgar-carbon font-bold text-xs uppercase tracking-widest">
                    <th className="px-8 py-6 border-b border-asgar-light/20">ID Anggota</th>
                    <th className="px-8 py-6 border-b border-asgar-light/20">Nama Lengkap</th>
                    <th className="px-8 py-6 border-b border-asgar-light/20">Pekerjaan</th>
                    <th className="px-8 py-6 border-b border-asgar-light/20">Tempat, Tanggal Lahir</th>
                    <th className="px-8 py-6 text-center border-b border-asgar-light/20">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-asgar-light/10">
                  {members.map((member, idx) => (
                    <tr key={idx} className="hover:bg-asgar-accent/5 transition group">
                      <td className="px-8 py-5 font-mono text-asgar-primary font-bold">{member.id}</td>
                      <td className="px-8 py-5 font-bold text-asgar-carbon">{member.name}</td>
                      <td className="px-8 py-5 text-asgar-carbon/70">{member.job}</td>
                      <td className="px-8 py-5 text-asgar-carbon/70 italic">{member.birthPlace}, {new Date(member.birthDate).toLocaleDateString('id-ID')}</td>
                      <td className="px-8 py-5 text-center">
                        <button className="p-2 text-asgar-light hover:text-asgar-primary transition">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 00-2 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'content':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-3xl font-bold text-asgar-carbon">Kelola Konten & Media</h2>
              <p className="text-asgar-carbon/60">Atur apa yang tampil di halaman depan website.</p>
            </div>

            {/* Sub-tab Navigation */}
            <div className="flex space-x-4 p-1 bg-asgar-light/20 rounded-2xl w-fit">
              {(['berita', 'acara', 'sosmed'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setContentSubTab(tab)}
                  className={`px-8 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                    contentSubTab === tab ? 'bg-white text-asgar-primary shadow-sm' : 'text-asgar-carbon/50 hover:text-asgar-carbon'
                  }`}
                >
                  {tab === 'berita' ? 'Berita & Informasi' : tab === 'acara' ? 'Agenda Acara' : 'Media Sosial'}
                </button>
              ))}
            </div>

            {/* Sub-tab Content */}
            <div className="mt-8">
              {contentSubTab === 'berita' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <button 
                    onClick={() => setIsContentModalOpen(true)}
                    className="border-2 border-dashed border-asgar-light rounded-[32px] p-8 flex flex-col items-center justify-center text-asgar-light hover:border-asgar-accent hover:text-asgar-primary transition group h-full min-h-[250px]"
                  >
                    <div className="w-16 h-16 bg-asgar-light/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-asgar-accent transition">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <span className="font-bold">Tambah Berita Baru</span>
                  </button>
                  {news.map((item) => (
                    <div key={item.id} className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-asgar-light group">
                      <div className="h-40 overflow-hidden relative">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-asgar-primary uppercase tracking-widest">{item.category}</span>
                      </div>
                      <div className="p-6">
                        <h4 className="font-bold text-asgar-carbon mb-2 line-clamp-1">{item.title}</h4>
                        <p className="text-xs text-asgar-carbon/40 mb-4">{new Date(item.date).toLocaleDateString('id-ID', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                        <div className="flex space-x-2">
                          <button className="flex-1 bg-asgar-light/20 text-asgar-carbon py-2 rounded-xl text-xs font-bold hover:bg-asgar-accent transition">Edit</button>
                          <button className="bg-red-50 text-red-500 p-2 rounded-xl hover:bg-red-100 transition">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {contentSubTab === 'acara' && (
                <div className="space-y-6">
                  <div className="flex justify-end">
                    <button onClick={() => setIsContentModalOpen(true)} className="bg-asgar-primary text-white px-6 py-3 rounded-2xl font-bold hover:bg-asgar-accent hover:text-asgar-primary transition flex items-center space-x-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      <span>Tambah Agenda Acara</span>
                    </button>
                  </div>
                  <div className="bg-white rounded-[32px] border border-asgar-light overflow-hidden">
                    {events.map((event) => (
                      <div key={event.id} className="flex flex-col md:flex-row items-center p-6 border-b border-asgar-light/10 last:border-0 hover:bg-asgar-light/5 transition">
                        <div className="w-full md:w-32 h-20 rounded-2xl overflow-hidden shrink-0 mb-4 md:mb-0">
                          <img src={event.image} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 md:px-8">
                          <h4 className="font-bold text-asgar-carbon text-lg">{event.name}</h4>
                          <div className="flex items-center space-x-4 mt-1 text-sm text-asgar-carbon/40">
                            <span className="flex items-center"><svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>{event.date}</span>
                            <span className="flex items-center"><svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>{event.location}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2 shrink-0">
                          <button className="px-4 py-2 bg-asgar-light/20 text-asgar-carbon rounded-xl text-sm font-bold hover:bg-asgar-accent transition">Detail</button>
                          <button className="px-4 py-2 bg-red-50 text-red-500 rounded-xl text-sm font-bold hover:bg-red-100 transition">Hapus</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {contentSubTab === 'sosmed' && (
                <div className="bg-white rounded-[32px] p-10 border border-asgar-light shadow-sm max-w-3xl">
                  <h3 className="text-xl font-bold text-asgar-carbon mb-8">Tautan Media Sosial Resmi</h3>
                  <div className="space-y-6">
                    {(['instagram', 'facebook', 'twitter', 'youtube'] as const).map((platform) => (
                      <div key={platform}>
                        <label className="block text-xs font-bold text-asgar-light uppercase tracking-widest mb-3 capitalize">{platform}</label>
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-asgar-light/10 rounded-2xl flex items-center justify-center text-asgar-primary">
                            {platform === 'instagram' && <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" /></svg>}
                            {platform === 'facebook' && <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.784h-2.954v-3.425h2.954v-2.527c0-2.925 1.787-4.516 4.396-4.516 1.248 0 2.322.092 2.633.133v3.056l-1.808.001c-1.419 0-1.693.675-1.693 1.662v2.175h3.384l-.441 3.425h-2.943v8.784h6.027c.731 0 1.325-.593 1.325-1.324v-21.351c0-.732-.593-1.325-1.325-1.325z" /></svg>}
                            {platform === 'twitter' && <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>}
                            {platform === 'youtube' && <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>}
                          </div>
                          <input 
                            value={(sosmed as any)[platform]}
                            onChange={(e) => setSosmed(prev => ({ ...prev, [platform]: e.target.value }))}
                            className="flex-1 px-5 py-4 rounded-2xl bg-asgar-light/10 border border-asgar-light/20 focus:border-asgar-primary focus:bg-white transition outline-none" 
                            placeholder={`URL ${platform} Asgar Jaya...`}
                          />
                        </div>
                      </div>
                    ))}
                    <div className="pt-6 border-t border-asgar-light/10">
                      <button className="w-full bg-asgar-primary text-white py-4 rounded-2xl font-bold hover:bg-asgar-accent hover:text-asgar-primary transition shadow-lg">Simpan Konfigurasi</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            {role === UserRole.SUPER_ADMIN ? (
              <>
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-3xl font-bold text-asgar-carbon">Manajemen Pengguna</h2>
                    <p className="text-asgar-carbon/60">Kelola akun administrator organisasi Asgar Jaya.</p>
                  </div>
                  <button 
                    onClick={() => setIsAdminModalOpen(true)}
                    className="bg-asgar-primary text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:bg-asgar-accent hover:text-asgar-primary transition flex items-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    <span>Tambah Admin Baru</span>
                  </button>
                </div>

                <div className="bg-white rounded-[32px] shadow-sm border border-asgar-light overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-asgar-light/20 text-asgar-carbon font-bold text-xs uppercase tracking-widest">
                        <th className="px-8 py-6">ID</th>
                        <th className="px-8 py-6">Username</th>
                        <th className="px-8 py-6">Email</th>
                        <th className="px-8 py-6">Role</th>
                        <th className="px-8 py-6">Bergabung</th>
                        <th className="px-8 py-6 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-asgar-light/10">
                      <tr className="bg-asgar-accent/10">
                        <td className="px-8 py-5 font-mono text-xs text-asgar-light">SA-01</td>
                        <td className="px-8 py-5 font-bold text-asgar-carbon flex items-center">
                          superadmin <span className="ml-2 px-2 py-0.5 bg-asgar-primary text-white text-[10px] rounded-full uppercase">You</span>
                        </td>
                        <td className="px-8 py-5 text-asgar-carbon/70">admin-asgar@mail.com</td>
                        <td className="px-8 py-5"><span className="px-3 py-1 bg-asgar-accent/30 text-asgar-primary rounded-full text-[10px] font-bold uppercase">Superadmin</span></td>
                        <td className="px-8 py-5 text-asgar-carbon/40 text-xs italic">2023-10-01</td>
                        <td className="px-8 py-5 text-center">
                          <span className="text-asgar-light text-xs font-bold uppercase tracking-widest">LOCKED</span>
                        </td>
                      </tr>
                      {admins.map((admin) => (
                        <tr key={admin.id} className="hover:bg-asgar-light/5 transition group">
                          <td className="px-8 py-5 font-mono text-xs text-asgar-light">{admin.id}</td>
                          <td className="px-8 py-5 font-bold text-asgar-carbon">{admin.username}</td>
                          <td className="px-8 py-5 text-asgar-carbon/70">{admin.email}</td>
                          <td className="px-8 py-5"><span className="px-3 py-1 bg-asgar-light/20 text-asgar-carbon/70 rounded-full text-[10px] font-bold uppercase">{admin.role}</span></td>
                          <td className="px-8 py-5 text-asgar-carbon/40 text-xs italic">{admin.dateJoined}</td>
                          <td className="px-8 py-5 text-center">
                            <div className="flex justify-center space-x-2">
                              <button className="p-2 text-asgar-light hover:text-red-500 transition" title="Hapus User">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-[32px] p-12 border border-asgar-light shadow-sm max-w-2xl text-center">
                <div className="w-24 h-24 bg-asgar-light/10 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-lg">
                   <img src="https://picsum.photos/seed/admin/100" className="w-full h-full object-cover" />
                </div>
                <h2 className="text-2xl font-bold text-asgar-carbon mb-1">Profil Admin Asgar</h2>
                <p className="text-asgar-carbon/40 mb-8 italic">Terdaftar sebagai Staf Administrator</p>
                <div className="space-y-4 text-left">
                  <div className="p-4 bg-asgar-light/5 rounded-2xl flex justify-between items-center border border-asgar-light/10">
                    <span className="text-xs font-bold text-asgar-light uppercase tracking-widest">Username</span>
                    <span className="font-bold text-asgar-carbon">admin</span>
                  </div>
                  <div className="p-4 bg-asgar-light/5 rounded-2xl flex justify-between items-center border border-asgar-light/10">
                    <span className="text-xs font-bold text-asgar-light uppercase tracking-widest">Email</span>
                    <span className="font-bold text-asgar-carbon">asgar-staff@mail.com</span>
                  </div>
                  <div className="p-4 bg-asgar-light/5 rounded-2xl flex justify-between items-center border border-asgar-light/10">
                    <span className="text-xs font-bold text-asgar-light uppercase tracking-widest">Hak Akses</span>
                    <span className="px-3 py-1 bg-asgar-accent/30 text-asgar-primary rounded-full text-[10px] font-bold uppercase">Admin Konten</span>
                  </div>
                </div>
                <button className="mt-10 text-asgar-primary font-bold hover:underline">Ganti Kata Sandi</button>
              </div>
            )}
          </div>
        );

      case 'dashboard':
      default:
        return (
          <div className="space-y-12 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-[32px] shadow-sm border border-asgar-light flex flex-col justify-between hover:border-asgar-primary transition">
                <div>
                  <span className="text-asgar-light font-bold text-xs uppercase tracking-widest mb-4 block">Total Anggota</span>
                  <div className="text-5xl font-extrabold text-asgar-primary">{1250 + members.length - 2}</div>
                </div>
                <div className="mt-6 w-full h-2 bg-asgar-light/10 rounded-full overflow-hidden">
                  <div className="bg-asgar-primary h-full w-[85%]"></div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[32px] shadow-sm border border-asgar-light flex flex-col justify-between hover:border-asgar-accent transition">
                <div>
                  <span className="text-asgar-light font-bold text-xs uppercase tracking-widest mb-4 block">Forum Menunggu</span>
                  <div className="text-5xl font-extrabold text-asgar-primary">12</div>
                </div>
                <p className="text-asgar-carbon/40 text-sm mt-6">Butuh persetujuan admin</p>
              </div>

              <div className="bg-white p-8 rounded-[32px] shadow-sm border border-asgar-light flex flex-col justify-between hover:border-asgar-accent transition">
                <div>
                  <span className="text-asgar-light font-bold text-xs uppercase tracking-widest mb-4 block">Kegiatan Mendatang</span>
                  <div className="text-5xl font-extrabold text-asgar-primary">{events.length}</div>
                </div>
                <p className="text-asgar-carbon/40 text-sm mt-6">Bulan Februari</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-asgar-light shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-asgar-carbon">Aktivitas Terkini</h3>
                <button className="text-asgar-primary font-bold text-sm hover:underline">Semua Log</button>
              </div>
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between py-4 border-b border-asgar-light/10 last:border-0">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-asgar-accent/20 rounded-full flex items-center justify-center text-asgar-primary font-bold">AJ</div>
                      <div>
                        <p className="font-semibold text-asgar-carbon">Update Struktur Organisasi</p>
                        <p className="text-xs text-asgar-carbon/40">Oleh Admin Staff • {i * 2} Jam yang lalu</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-asgar-accent/30 text-asgar-primary rounded-full text-[10px] font-bold uppercase tracking-wider">Tuntas</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-white text-asgar-carbon font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-asgar-primary flex flex-col h-full text-white shadow-2xl shrink-0">
        <div className="p-8 flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md">
            <svg className="w-6 h-6 text-asgar-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
          </div>
          <span className="text-xl font-bold tracking-tight">Admin Portal</span>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setContentSubTab('berita'); }}
              className={`w-full flex items-center space-x-3 px-4 py-4 rounded-xl transition-all duration-200 ${
                activeTab === item.id ? 'bg-white text-asgar-primary font-bold shadow-lg' : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
          <button onClick={onBackToSite} className="w-full flex items-center space-x-3 px-4 py-4 rounded-xl text-asgar-accent hover:bg-white/10 transition-all mt-8 border border-white/20">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            <span>Lihat Website</span>
          </button>
        </nav>
        <div className="p-6 mt-auto border-t border-white/10">
          <button onClick={onLogout} className="w-full flex items-center space-x-3 px-4 py-3 text-white/70 hover:text-white transition group">
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            <span className="font-semibold">Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-asgar-light/20 h-20 flex items-center justify-between px-10 shrink-0">
          <h1 className="text-2xl font-bold text-asgar-carbon capitalize">{menuItems.find(m => m.id === activeTab)?.label}</h1>
          <div className="flex items-center space-x-6">
            <div className="flex flex-col items-end">
              <span className="font-bold text-asgar-carbon leading-none">{role === UserRole.SUPER_ADMIN ? 'Superadmin' : 'Admin Asgar'}</span>
              <span className="text-xs text-asgar-light mt-1 uppercase tracking-widest">{role === UserRole.SUPER_ADMIN ? 'Full Access' : 'Content Editor'}</span>
            </div>
            <div className="w-12 h-12 bg-asgar-light/20 rounded-full border-2 border-asgar-accent shadow-sm overflow-hidden">
              <img src="https://picsum.photos/seed/admin/100" alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-10">
          {renderContent()}
        </div>
      </main>

      {/* Modals... colors updated within triggers and container headers */}
      {/* (Member Modal, Admin Modal, Content Modal all receive asgar-primary/accent color updates in JSX) */}
      
      {/* Modal containers will use asgar-primary for headers */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-asgar-carbon/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
            <div className="bg-asgar-primary p-8 text-white relative">
              <h2 className="text-2xl font-bold">Input Data Anggota</h2>
              <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-white/60 hover:text-white transition"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>
            <form onSubmit={handleAddMember} className="p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-1"><label className="block text-xs font-bold text-asgar-light uppercase tracking-widest mb-2">ID Anggota</label><input required name="id" value={formData.id} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl bg-white border border-asgar-light focus:border-asgar-primary outline-none" /></div>
                <div className="col-span-2"><label className="block text-xs font-bold text-asgar-light uppercase tracking-widest mb-2">Nama Lengkap</label><input required name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl bg-white border border-asgar-light focus:border-asgar-primary outline-none" /></div>
                <div className="col-span-2"><label className="block text-xs font-bold text-asgar-light uppercase tracking-widest mb-2">Pekerjaan</label><input required name="job" value={formData.job} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl bg-white border border-asgar-light focus:border-asgar-primary outline-none" /></div>
                <div className="col-span-1"><label className="block text-xs font-bold text-asgar-light uppercase tracking-widest mb-2">Tempat Lahir</label><input required name="birthPlace" value={formData.birthPlace} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl bg-white border border-asgar-light focus:border-asgar-primary outline-none" /></div>
                <div className="col-span-1"><label className="block text-xs font-bold text-asgar-light uppercase tracking-widest mb-2">Tanggal Lahir</label><input required type="date" name="birthDate" value={formData.birthDate} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl bg-white border border-asgar-light focus:border-asgar-primary outline-none" /></div>
              </div>
              <div className="pt-4 flex space-x-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 text-asgar-carbon/60 font-bold hover:bg-asgar-light/10 rounded-2xl transition">Batal</button>
                <button type="submit" className="flex-[2] py-4 bg-asgar-primary text-white font-bold rounded-2xl shadow-lg hover:bg-asgar-accent hover:text-asgar-primary transition">Simpan Data</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
