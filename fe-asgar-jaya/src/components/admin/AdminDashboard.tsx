import React, { useState, useRef } from 'react';
import { UserRole, MemberData } from '@/types';
import { useMembers } from '@/hooks/useMembers';
import { useNews } from '@/hooks/useNews';
import { useEvents } from '@/hooks/useEvents';
import { useAdmins } from '@/hooks/useAdmins';
import DashboardOverview from './DashboardOverview';
import MemberManagement from './MemberManagement';
import ContentManagement from './ContentManagement';
import AdminManagement from './AdminManagement';
import Modal from '@/components/common/Modal';
import { Input } from '@/components/common/Input';
import Button from '@/components/common/Button';

interface AdminDashboardProps {
    role: UserRole;
    onLogout: () => void;
    onBackToSite: () => void;
}

type ModalType = 'member' | 'news' | 'event' | 'admin' | null;

const AdminDashboard: React.FC<AdminDashboardProps> = ({ role, onLogout, onBackToSite }) => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [modalType, setModalType] = useState<ModalType>(null);

    // Hooks
    const { addMember } = useMembers();
    const { addNews } = useNews();
    const { addEvent } = useEvents();
    const { addAdmin } = useAdmins();

    // Form states
    const [formData, setFormData] = useState<MemberData>({
        id: '',
        name: '',
        job: '',
        birthPlace: '',
        birthDate: '',
    });
    const [newsForm, setNewsForm] = useState({ title: '', category: 'Berita', image: '' });
    const [eventForm, setEventForm] = useState({ name: '', date: '', location: '', image: '' });
    const [adminForm, setAdminForm] = useState({ username: '', email: '', password: '' });

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'news' | 'event') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (type === 'news') setNewsForm((prev) => ({ ...prev, image: reader.result as string }));
                else setEventForm((prev) => ({ ...prev, image: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddMember = (e: React.FormEvent) => {
        e.preventDefault();
        addMember(formData);
        setFormData({ id: '', name: '', job: '', birthPlace: '', birthDate: '' });
        setModalType(null);
    };

    const handleAddNews = (e: React.FormEvent) => {
        e.preventDefault();
        addNews({
            title: newsForm.title,
            category: newsForm.category,
            date: new Date().toISOString().split('T')[0],
            image: newsForm.image,
        });
        setNewsForm({ title: '', category: 'Berita', image: '' });
        setModalType(null);
    };

    const handleAddEvent = (e: React.FormEvent) => {
        e.preventDefault();
        addEvent({
            name: eventForm.name,
            date: eventForm.date,
            location: eventForm.location,
            image: eventForm.image,
        });
        setEventForm({ name: '', date: '', location: '', image: '' });
        setModalType(null);
    };

    const handleAddAdmin = (e: React.FormEvent) => {
        e.preventDefault();
        addAdmin({
            username: adminForm.username,
            email: adminForm.email,
            role: 'Admin',
        });
        setAdminForm({ username: '', email: '', password: '' });
        setModalType(null);
    };

    const menuItems = [
        {
            id: 'dashboard',
            label: 'Dashboard',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                    />
                </svg>
            ),
        },
        {
            id: 'members',
            label: 'Data Anggota',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                </svg>
            ),
        },
        {
            id: 'content',
            label: 'Kelola Konten',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l5 5v11a2 2 0 01-2 2z"
                    />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 4v5h5" />
                </svg>
            ),
        },
        {
            id: 'forum',
            label: 'Manajemen Forum',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                </svg>
            ),
        },
        {
            id: 'users',
            label: role === UserRole.SUPER_ADMIN ? 'Kelola User' : 'Profil Admin',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                </svg>
            ),
        },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'members':
                return <MemberManagement onOpenModal={() => setModalType('member')} />;
            case 'content':
                return (
                    <ContentManagement
                        onOpenModal={(type) => setModalType(type === 'news' ? 'news' : 'event')}
                    />
                );
            case 'users':
                return <AdminManagement role={role} onOpenModal={() => setModalType('admin')} />;
            case 'forum':
                return (
                    <div className="text-center py-20">
                        <h3 className="text-2xl font-bold text-asgar-carbon">Forum Management</h3>
                        <p className="text-asgar-light mt-2">Coming soon...</p>
                    </div>
                );
            case 'dashboard':
            default:
                return <DashboardOverview />;
        }
    };

    return (
        <div className="flex h-screen bg-white text-asgar-carbon font-sans">
            {/* Sidebar */}
            <aside className="w-72 bg-asgar-primary flex flex-col h-full text-white shadow-2xl shrink-0">
                <div className="p-8 flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md">
                        <svg className="w-6 h-6 text-asgar-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold tracking-tight">Admin Portal</span>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-4 rounded-xl transition-all duration-200 ${activeTab === item.id
                                ? 'bg-white text-asgar-primary font-bold shadow-lg'
                                : 'text-white/70 hover:bg-white/10 hover:text-white'
                                }`}
                            aria-label={`Navigate to ${item.label}`}
                            aria-current={activeTab === item.id ? 'page' : undefined}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </button>
                    ))}
                    <button
                        onClick={onBackToSite}
                        className="w-full flex items-center space-x-3 px-4 py-4 rounded-xl text-asgar-accent hover:bg-white/10 transition-all mt-8 border border-white/20"
                        aria-label="Return to main website"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span>Lihat Website</span>
                    </button>
                </nav>
                <div className="p-6 mt-auto border-t border-white/10">
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center space-x-3 px-4 py-3 text-white/70 hover:text-white transition group"
                        aria-label="Logout from admin panel"
                    >
                        <svg
                            className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                        </svg>
                        <span className="font-semibold">Log Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="bg-white border-b border-asgar-light/20 h-20 flex items-center justify-between px-10 shrink-0">
                    <h1 className="text-2xl font-bold text-asgar-carbon capitalize">
                        {menuItems.find((m) => m.id === activeTab)?.label}
                    </h1>
                    <div className="flex items-center space-x-6">
                        <div className="flex flex-col items-end">
                            <span className="font-bold text-asgar-carbon leading-none">
                                {role === UserRole.SUPER_ADMIN ? 'Superadmin' : 'Admin Asgar'}
                            </span>
                            <span className="text-xs text-asgar-light mt-1 uppercase tracking-widest">
                                {role === UserRole.SUPER_ADMIN ? 'Full Access' : 'Content Editor'}
                            </span>
                        </div>
                        <div className="w-12 h-12 bg-asgar-light/20 rounded-full border-2 border-asgar-accent shadow-sm overflow-hidden">
                            <img src="https://picsum.photos/seed/admin/100" alt="Avatar" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </header>
                <div className="flex-1 overflow-y-auto p-10">{renderContent()}</div>
            </main>

            {/* Modals */}
            <Modal isOpen={modalType === 'member'} onClose={() => setModalType(null)} title="Input Data Anggota">
                <form onSubmit={handleAddMember} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="ID Anggota"
                            name="id"
                            value={formData.id}
                            onChange={handleInputChange}
                            required
                        />
                        <div className="col-span-2">
                            <Input
                                label="Nama Lengkap"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <div className="col-span-2">
                            <Input
                                label="Pekerjaan"
                                name="job"
                                value={formData.job}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <Input
                            label="Tempat Lahir"
                            name="birthPlace"
                            value={formData.birthPlace}
                            onChange={handleInputChange}
                            required
                        />
                        <Input
                            label="Tanggal Lahir"
                            name="birthDate"
                            type="date"
                            value={formData.birthDate}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="pt-4 flex space-x-3">
                        <Button type="button" onClick={() => setModalType(null)} variant="ghost" className="flex-1">
                            Batal
                        </Button>
                        <Button type="submit" variant="primary" className="flex-[2]">
                            Simpan Data
                        </Button>
                    </div>
                </form>
            </Modal>

            <Modal
                isOpen={modalType === 'news'}
                onClose={() => setModalType(null)}
                title="Tambah Berita Baru"
            >
                <form onSubmit={handleAddNews} className="space-y-5">
                    <Input
                        label="Judul Berita"
                        value={newsForm.title}
                        onChange={(e) => setNewsForm((prev) => ({ ...prev, title: e.target.value }))}
                        required
                    />
                    <div>
                        <label className="block text-xs font-bold text-asgar-light uppercase tracking-widest mb-2">
                            Kategori
                        </label>
                        <select
                            value={newsForm.category}
                            onChange={(e) => setNewsForm((prev) => ({ ...prev, category: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl bg-white border-2 border-asgar-light focus:border-asgar-primary outline-none"
                        >
                            <option>Berita</option>
                            <option>Undangan</option>
                            <option>Pengumuman</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-asgar-light uppercase tracking-widest mb-2">
                            Upload Gambar
                        </label>
                        <input
                            ref={fileInputRef}
                            type="file"
                            onChange={(e) => handleImageUpload(e, 'news')}
                            accept="image/*"
                            className="w-full px-4 py-3 rounded-xl bg-white border-2 border-asgar-light focus:border-asgar-primary outline-none"
                        />
                    </div>
                    <div className="pt-4 flex space-x-3">
                        <Button type="button" onClick={() => setModalType(null)} variant="ghost" className="flex-1">
                            Batal
                        </Button>
                        <Button type="submit" variant="primary" className="flex-[2]">
                            Publish
                        </Button>
                    </div>
                </form>
            </Modal>

            <Modal
                isOpen={modalType === 'event'}
                onClose={() => setModalType(null)}
                title="Tambah Agenda Acara"
            >
                <form onSubmit={handleAddEvent} className="space-y-5">
                    <Input
                        label="Nama Acara"
                        value={eventForm.name}
                        onChange={(e) => setEventForm((prev) => ({ ...prev, name: e.target.value }))}
                        required
                    />
                    <Input
                        label="Tanggal"
                        type="date"
                        value={eventForm.date}
                        onChange={(e) => setEventForm((prev) => ({ ...prev, date: e.target.value }))}
                        required
                    />
                    <Input
                        label="Lokasi"
                        value={eventForm.location}
                        onChange={(e) => setEventForm((prev) => ({ ...prev, location: e.target.value }))}
                        required
                    />
                    <div>
                        <label className="block text-xs font-bold text-asgar-light uppercase tracking-widest mb-2">
                            Upload Gambar
                        </label>
                        <input
                            type="file"
                            onChange={(e) => handleImageUpload(e, 'event')}
                            accept="image/*"
                            className="w-full px-4 py-3 rounded-xl bg-white border-2 border-asgar-light focus:border-asgar-primary outline-none"
                        />
                    </div>
                    <div className="pt-4 flex space-x-3">
                        <Button type="button" onClick={() => setModalType(null)} variant="ghost" className="flex-1">
                            Batal
                        </Button>
                        <Button type="submit" variant="primary" className="flex-[2]">
                            Simpan
                        </Button>
                    </div>
                </form>
            </Modal>

            <Modal
                isOpen={modalType === 'admin'}
                onClose={() => setModalType(null)}
                title="Tambah Admin Baru"
            >
                <form onSubmit={handleAddAdmin} className="space-y-5">
                    <Input
                        label="Username"
                        value={adminForm.username}
                        onChange={(e) => setAdminForm((prev) => ({ ...prev, username: e.target.value }))}
                        required
                    />
                    <Input
                        label="Email"
                        type="email"
                        value={adminForm.email}
                        onChange={(e) => setAdminForm((prev) => ({ ...prev, email: e.target.value }))}
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        value={adminForm.password}
                        onChange={(e) => setAdminForm((prev) => ({ ...prev, password: e.target.value }))}
                        required
                    />
                    <div className="pt-4 flex space-x-3">
                        <Button type="button" onClick={() => setModalType(null)} variant="ghost" className="flex-1">
                            Batal
                        </Button>
                        <Button type="submit" variant="primary" className="flex-[2]">
                            Buat Akun
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default AdminDashboard;
