import React from 'react';
import { MemberData } from '@/types';
import { useMembers } from '@/hooks/useMembers';
import Button from '@/components/common/Button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { memberSchema } from '@/schemas/validation';

interface MemberManagementProps {
    onOpenModal: () => void;
}

const MemberManagement: React.FC<MemberManagementProps> = ({ onOpenModal }) => {
    const { members } = useMembers();

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-asgar-carbon">Manajemen Anggota</h2>
                    <p className="text-asgar-carbon/60">Total terdaftar: {members.length} Anggota</p>
                </div>
                <Button onClick={onOpenModal} variant="primary">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Tambah Anggota Baru</span>
                </Button>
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
                        {members.map((member) => (
                            <tr key={member.id} className="hover:bg-asgar-accent/5 transition group">
                                <td className="px-8 py-5 font-mono text-asgar-primary font-bold">{member.id}</td>
                                <td className="px-8 py-5 font-bold text-asgar-carbon">{member.name}</td>
                                <td className="px-8 py-5 text-asgar-carbon/70">{member.job}</td>
                                <td className="px-8 py-5 text-asgar-carbon/70 italic">
                                    {member.birthPlace}, {new Date(member.birthDate).toLocaleDateString('id-ID')}
                                </td>
                                <td className="px-8 py-5 text-center">
                                    <button
                                        className="p-2 text-asgar-light hover:text-asgar-primary transition"
                                        aria-label={`Edit ${member.name}`}
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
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
};

export default MemberManagement;
