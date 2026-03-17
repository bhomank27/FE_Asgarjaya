import React, { useState } from 'react';
import { useNews } from '@/hooks/useNews';
import { useEvents } from '@/hooks/useEvents';
import { useSocialMedia } from '@/hooks/useSocialMedia';
import Button from '@/components/common/Button';

type ContentTab = 'berita' | 'acara' | 'sosmed';

interface ContentManagementProps {
    onOpenModal: (type: 'news' | 'event') => void;
}

const ContentManagement: React.FC<ContentManagementProps> = ({ onOpenModal }) => {
    const { news } = useNews();
    const { events } = useEvents();
    const { sosmed, setSosmed } = useSocialMedia();
    const [contentSubTab, setContentSubTab] = useState<ContentTab>('berita');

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
                        className={`px-8 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${contentSubTab === tab
                                ? 'bg-white text-asgar-primary shadow-sm'
                                : 'text-asgar-carbon/50 hover:text-asgar-carbon'
                            }`}
                        aria-label={`Switch to ${tab} tab`}
                        aria-pressed={contentSubTab === tab}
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
                            onClick={() => onOpenModal('news')}
                            className="border-2 border-dashed border-asgar-light rounded-[32px] p-8 flex flex-col items-center justify-center text-asgar-light hover:border-asgar-accent hover:text-asgar-primary transition group h-full min-h-[250px]"
                            aria-label="Add new news article"
                        >
                            <div className="w-16 h-16 bg-asgar-light/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-asgar-accent transition">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <span className="font-bold">Tambah Berita Baru</span>
                        </button>
                        {news.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-asgar-light group"
                            >
                                <div className="h-40 overflow-hidden relative">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                                    />
                                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-asgar-primary uppercase tracking-widest">
                                        {item.category}
                                    </span>
                                </div>
                                <div className="p-6">
                                    <h4 className="font-bold text-asgar-carbon mb-2 line-clamp-1">{item.title}</h4>
                                    <p className="text-xs text-asgar-carbon/40 mb-4">
                                        {new Date(item.date).toLocaleDateString('id-ID', {
                                            month: 'long',
                                            day: 'numeric',
                                            year: 'numeric',
                                        })}
                                    </p>
                                    <div className="flex space-x-2">
                                        <button className="flex-1 bg-asgar-light/20 text-asgar-carbon py-2 rounded-xl text-xs font-bold hover:bg-asgar-accent transition">
                                            Edit
                                        </button>
                                        <button className="bg-red-50 text-red-500 p-2 rounded-xl hover:bg-red-100 transition">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                />
                                            </svg>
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
                            <Button onClick={() => onOpenModal('event')} variant="primary">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                    />
                                </svg>
                                <span>Tambah Agenda Acara</span>
                            </Button>
                        </div>
                        <div className="bg-white rounded-[32px] border border-asgar-light overflow-hidden">
                            {events.map((event) => (
                                <div
                                    key={event.id}
                                    className="flex flex-col md:flex-row items-center p-6 border-b border-asgar-light/10 last:border-0 hover:bg-asgar-light/5 transition"
                                >
                                    <div className="w-full md:w-32 h-20 rounded-2xl overflow-hidden shrink-0 mb-4 md:mb-0">
                                        <img src={event.image} alt={event.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 md:px-8">
                                        <h4 className="font-bold text-asgar-carbon text-lg">{event.name}</h4>
                                        <div className="flex items-center space-x-4 mt-1 text-sm text-asgar-carbon/40">
                                            <span className="flex items-center">
                                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                {event.date}
                                            </span>
                                            <span className="flex items-center">
                                                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                </svg>
                                                {event.location}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2 shrink-0">
                                        <button className="px-4 py-2 bg-asgar-light/20 text-asgar-carbon rounded-xl text-sm font-bold hover:bg-asgar-accent transition">
                                            Detail
                                        </button>
                                        <button className="px-4 py-2 bg-red-50 text-red-500 rounded-xl text-sm font-bold hover:bg-red-100 transition">
                                            Hapus
                                        </button>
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
                                    <label
                                        htmlFor={`social-${platform}`}
                                        className="block text-xs font-bold text-asgar-light uppercase tracking-widest mb-3 capitalize"
                                    >
                                        {platform}
                                    </label>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-12 h-12 bg-asgar-light/10 rounded-2xl flex items-center justify-center text-asgar-primary">
                                            {platform === 'instagram' && (
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
                                                </svg>
                                            )}
                                            {platform === 'facebook' && (
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.784h-2.954v-3.425h2.954v-2.527c0-2.925 1.787-4.516 4.396-4.516 1.248 0 2.322.092 2.633.133v3.056l-1.808.001c-1.419 0-1.693.675-1.693 1.662v2.175h3.384l-.441 3.425h-2.943v8.784h6.027c.731 0 1.325-.593 1.325-1.324v-21.351c0-.732-.593-1.325-1.325-1.325z" />
                                                </svg>
                                            )}
                                            {platform === 'twitter' && (
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                                </svg>
                                            )}
                                            {platform === 'youtube' && (
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                                </svg>
                                            )}
                                        </div>
                                        <input
                                            id={`social-${platform}`}
                                            value={sosmed[platform]}
                                            onChange={(e) => setSosmed((prev) => ({ ...prev, [platform]: e.target.value }))}
                                            className="flex-1 px-5 py-4 rounded-2xl bg-asgar-light/10 border border-asgar-light/20 focus:border-asgar-primary focus:bg-white transition outline-none"
                                            placeholder={`URL ${platform} Asgar Jaya...`}
                                            aria-label={`${platform} URL`}
                                        />
                                    </div>
                                </div>
                            ))}
                            <div className="pt-6 border-t border-asgar-light/10">
                                <Button variant="primary" className="w-full">
                                    Simpan Konfigurasi
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ContentManagement;
