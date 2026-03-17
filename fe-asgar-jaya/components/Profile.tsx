
import React from 'react';

const Profile: React.FC = () => {
  return (
    <section id="profile" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-asgar-accent text-asgar-primary rounded-full text-xs font-extrabold tracking-widest uppercase">
              Tentang Kami
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-asgar-carbon leading-tight tracking-tight">
              Membangun Sinergi, <br />
              <span className="text-asgar-primary">Melestarikan Tradisi.</span>
            </h2>
            <p className="text-asgar-carbon text-lg leading-relaxed italic border-l-4 border-asgar-primary pl-6 font-normal">
              "Asgar Jaya adalah wadah aspirasi dan silaturahmi bagi seluruh lapisan masyarakat yang peduli akan kemajuan daerah Garut."
            </p>
            <p className="text-asgar-carbon/80 leading-relaxed font-normal">
              Didirikan dengan semangat kebersamaan, Asgar Jaya berfokus pada pengembangan potensi daerah, pemberdayaan ekonomi lokal, dan menjaga warisan budaya "Swiss Van Java" tetap hidup di era modern.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-asgar-light hover:border-asgar-primary transition-colors">
                <div className="w-12 h-12 bg-asgar-accent/30 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-asgar-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                </div>
                <h4 className="font-semibold text-asgar-primary mb-2">Visi</h4>
                <p className="text-sm text-asgar-carbon/60 font-normal">Menjadi organisasi rujukan dalam pemberdayaan masyarakat Garut yang unggul dan mandiri.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-asgar-light hover:border-asgar-primary transition-colors">
                <div className="w-12 h-12 bg-asgar-accent/30 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-asgar-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h4 className="font-semibold text-asgar-primary mb-2">Misi</h4>
                <p className="text-sm text-asgar-carbon/60 font-normal">Mempererat tali persaudaraan, mendukung UMKM lokal, dan menyelenggarakan kegiatan sosial bermanfaat.</p>
              </div>
            </div>
          </div>

          <div className="relative">
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-asgar-accent/30 rounded-full blur-3xl opacity-30"></div>
             <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
               <img 
                 src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=2070&auto=format&fit=crop" 
                 alt="Landscape Garut"
                 className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-asgar-primary to-transparent">
                 <div className="flex items-center space-x-4">
                    <div className="text-white text-3xl font-extrabold">10+</div>
                    <div className="text-asgar-accent text-sm leading-tight font-semibold uppercase tracking-widest">Tahun Melayani<br/>Komunitas Garut</div>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
