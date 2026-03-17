
import React from 'react';
import { MOCK_NEWS } from '@/utils/constants';

const InfoForum: React.FC = () => {
  return (
    <section id="info" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-extrabold text-asgar-primary mb-4 tracking-tight">Informasi & Forum</h2>
            <p className="text-asgar-carbon/60 font-normal">Berita terbaru, undangan kegiatan, dan diskusi hangat komunitas.</p>
          </div>
          <button className="mt-4 md:mt-0 text-asgar-primary font-bold hover:underline flex items-center uppercase text-xs tracking-widest">
            Lihat Semua Update
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_NEWS.map((post) => (
            <div key={post.id} className="group bg-white rounded-2xl overflow-hidden border border-asgar-light hover:border-asgar-primary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-[10px] uppercase font-extrabold px-3 py-1 rounded-full tracking-widest ${
                    post.type === 'invitation' ? 'bg-amber-100 text-amber-700' :
                    post.type === 'forum' ? 'bg-blue-100 text-blue-700' :
                    'bg-asgar-accent/30 text-asgar-primary'
                  }`}>
                    {post.type}
                  </span>
                  <span className="text-xs text-asgar-carbon/40 font-semibold">{new Date(post.date).toLocaleDateString('id-ID', { month: 'long', day: 'numeric', year: 'numeric'})}</span>
                </div>
                <h3 className="text-xl font-bold text-asgar-carbon mb-3 group-hover:text-asgar-primary transition tracking-tight">
                  {post.title}
                </h3>
                <p className="text-asgar-carbon/70 text-sm leading-relaxed mb-6 line-clamp-3 font-normal">
                  {post.content}
                </p>
                <button className="text-asgar-primary font-extrabold text-xs uppercase tracking-widest flex items-center group-hover:translate-x-1 transition-transform">
                  Baca Selengkapnya
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Calendar / Events Mini View */}
        <div className="mt-16 bg-asgar-primary rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20"></div>
          <div className="relative z-10 mb-8 md:mb-0 max-w-lg">
            <h3 className="text-2xl md:text-4xl font-extrabold mb-4 tracking-tight">Agenda Mendatang</h3>
            <p className="text-asgar-accent opacity-90 leading-relaxed mb-8 font-normal">
              Jangan lewatkan kegiatan komunitas kami. Pantau terus kalender undangan untuk berpartisipasi dalam membangun Garut yang lebih baik.
            </p>
            <div className="flex space-x-6">
              <div className="bg-white/10 backdrop-blur-sm p-5 rounded-2xl text-center border border-white/20 min-w-[110px]">
                <span className="block text-3xl font-extrabold">15</span>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-asgar-accent">Okt 2024</span>
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-extrabold text-lg tracking-tight">Silaturahmi Akbar Garut</span>
                <span className="text-sm text-asgar-accent font-semibold uppercase tracking-widest text-[10px] mt-1">Lapangan Alun-alun Garut, 08:00 WIB</span>
              </div>
            </div>
          </div>
          <button className="relative z-10 bg-white text-asgar-primary font-extrabold px-10 py-5 rounded-2xl shadow-lg hover:bg-asgar-accent transition transform hover:scale-105 active:scale-95 uppercase text-sm tracking-widest">
            Buka Kalender Event
          </button>
        </div>
      </div>
    </section>
  );
};

export default InfoForum;
