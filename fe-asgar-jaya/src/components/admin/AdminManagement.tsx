import React from 'react';
import { UserRole } from '@/types';
import { useAdmins } from '@/hooks/useAdmins';
import Button from '@/components/common/Button';

interface AdminManagementProps {
    role: UserRole;
    onOpenModal: () => void;
}

const AdminManagement: React.FC<AdminManagementProps> = ({ role, onOpenModal }) => {
    const { admins } = useAdmins();

    if (role !== UserRole.SUPER_ADMIN) {
        return (
            <div className="space-y-8 animate-in fade-in duration-500">
                <div className="bg-white rounded-[32px] p-12 border border-asgar-light shadow-sm max-w-2xl text-center">
                    <div className="w-24 h-24 bg-asgar-light/10 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-lg">
                        <img src="https://picsum.photos/seed/admin/100" alt="Admin avatar" className="w-full h-full object-cover" />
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
                            <span className="px-3 py-1 bg-asgar-accent/30 text-asgar-primary rounded-full text-[10px] font-bold uppercase">
                                Admin Konten
                            </span>
                        </div>
                    </div>
                    <button className="mt-10 text-asgar-primary font-bold hover:underline">Ganti Kata Sandi</button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-asgar-carbon">Manajemen Pengguna</h2>
                    <p className="text-asgar-carbon/60">Kelola akun administrator organisasi Asgar Jaya.</p>
                </div>
                <Button onClick={onOpenModal} variant="primary">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                        />
                    </svg>
                    <span>Tambah Admin Baru</span>
                </Button>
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
                                superadmin{' '}
                                <span className="ml-2 px-2 py-0.5 bg-asgar-primary text-white text-[10px] rounded-full uppercase">
                                    You
                                </span>
                            </td>
                            <td className="px-8 py-5 text-asgar-carbon/70">admin-asgar@mail.com</td>
                            <td className="px-8 py-5">
                                <span className="px-3 py-1 bg-asgar-accent/30 text-asgar-primary rounded-full text-[10px] font-bold uppercase">
                                    Superadmin
                                </span>
                            </td>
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
                                <td className="px-8 py-5">
                                    <span className="px-3 py-1 bg-asgar-light/20 text-asgar-carbon/70 rounded-full text-[10px] font-bold uppercase">
                                        {admin.role}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-asgar-carbon/40 text-xs italic">{admin.dateJoined}</td>
                                <td className="px-8 py-5 text-center">
                                    <div className="flex justify-center space-x-2">
                                        <button
                                            className="p-2 text-asgar-light hover:text-red-500 transition"
                                            title="Hapus User"
                                            aria-label={`Delete ${admin.username}`}
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminManagement;
