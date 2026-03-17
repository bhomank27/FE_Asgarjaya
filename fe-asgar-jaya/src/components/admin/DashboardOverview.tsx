import React from 'react';
import { useEvents } from '@/hooks/useEvents';

const DashboardOverview: React.FC = () => {
    const { events } = useEvents();

    return (
        <div className="space-y-12 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-asgar-light flex flex-col justify-between hover:border-asgar-primary transition">
                    <div>
                        <span className="text-asgar-light font-bold text-xs uppercase tracking-widest mb-4 block">
                            Total Anggota
                        </span>
                        <div className="text-5xl font-extrabold text-asgar-primary">1250</div>
                    </div>
                    <div className="mt-6 w-full h-2 bg-asgar-light/10 rounded-full overflow-hidden">
                        <div className="bg-asgar-primary h-full w-[85%]"></div>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-asgar-light flex flex-col justify-between hover:border-asgar-accent transition">
                    <div>
                        <span className="text-asgar-light font-bold text-xs uppercase tracking-widest mb-4 block">
                            Forum Menunggu
                        </span>
                        <div className="text-5xl font-extrabold text-asgar-primary">12</div>
                    </div>
                    <p className="text-asgar-carbon/40 text-sm mt-6">Butuh persetujuan admin</p>
                </div>

                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-asgar-light flex flex-col justify-between hover:border-asgar-accent transition">
                    <div>
                        <span className="text-asgar-light font-bold text-xs uppercase tracking-widest mb-4 block">
                            Kegiatan Mendatang
                        </span>
                        <div className="text-5xl font-extrabold text-asgar-primary">{events.length}</div>
                    </div>
                    <p className="text-asgar-carbon/40 text-sm mt-6">Bulan Februari</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-asgar-light shadow-sm">
                <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xl font-bold text-asgar-carbon">Aktivitas Terkini</h3>
                    <button className="text-asgar-primary font-bold text-sm hover:underline">
                        Semua Log
                    </button>
                </div>
                <div className="space-y-6">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="flex items-center justify-between py-4 border-b border-asgar-light/10 last:border-0"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-asgar-accent/20 rounded-full flex items-center justify-center text-asgar-primary font-bold">
                                    AJ
                                </div>
                                <div>
                                    <p className="font-semibold text-asgar-carbon">Update Struktur Organisasi</p>
                                    <p className="text-xs text-asgar-carbon/40">
                                        Oleh Admin Staff • {i * 2} Jam yang lalu
                                    </p>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-asgar-accent/30 text-asgar-primary rounded-full text-[10px] font-bold uppercase tracking-wider">
                                Tuntas
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
