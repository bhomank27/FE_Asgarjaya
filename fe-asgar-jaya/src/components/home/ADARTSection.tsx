
import React from 'react';

const ADARTSection: React.FC = () => {
  const adArtPoints = [
    {
      title: "Landasan Hukum",
      content: "Asgar Jaya berasaskan Pancasila dan berlandaskan Undang-Undang Dasar 1945 sebagai pilar utama pergerakan organisasi dalam bingkai NKRI.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: "Tujuan Organisasi",
      content: "Mewujudkan masyarakat Garut yang sejahtera melalui pemberdayaan ekonomi kreatif, pelestarian budaya daerah, dan aksi sosial kemanusiaan.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Hak & Kewajiban",
      content: "Setiap anggota berhak mendapatkan perlindungan hukum organisasi dan berkewajiban menjunjung tinggi nama baik serta AD/ART Asgar Jaya.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    }
  ];

  return (
    <section id="adart" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/3 space-y-6">
            <div className="inline-block px-4 py-2 bg-asgar-accent/30 text-asgar-primary rounded-full text-xs font-extrabold tracking-widest uppercase">
              Informasi Publik
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-asgar-carbon leading-tight tracking-tight">
              Anggaran Dasar & <br />
              <span className="text-asgar-primary">Anggaran Rumah Tangga</span>
            </h2>
            <p className="text-asgar-carbon/60 text-sm leading-relaxed font-normal">
              Transparansi adalah kunci kepercayaan. Kami menyajikan ringkasan aturan dasar organisasi yang menjadi acuan setiap gerak langkah pengurus dan anggota Asgar Jaya.
            </p>
            <button className="flex items-center space-x-3 bg-white text-asgar-primary px-6 py-4 rounded-2xl font-bold hover:bg-asgar-primary hover:text-white transition shadow-sm border border-asgar-primary">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span className="font-extrabold text-sm uppercase">Unduh Dokumen Lengkap (PDF)</span>
            </button>
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {adArtPoints.map((point, index) => (
              <div 
                key={index} 
                className={`p-8 rounded-[32px] border transition-all duration-300 ${
                  index === 0 ? 'bg-asgar-primary text-white border-asgar-primary shadow-xl' : 'bg-white border-asgar-light text-asgar-carbon hover:border-asgar-primary hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${
                  index === 0 ? 'bg-white/10 text-asgar-accent' : 'bg-asgar-accent/30 text-asgar-primary'
                }`}>
                  {point.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{point.title}</h3>
                <p className={`text-sm leading-relaxed font-normal ${index === 0 ? 'text-white/70' : 'text-asgar-carbon/60'}`}>
                  {point.content}
                </p>
              </div>
            ))}
            
            <div className="p-8 rounded-[32px] border border-dashed border-asgar-light flex flex-col justify-center items-center text-center space-y-4 bg-asgar-light/10">
              <div className="w-10 h-10 rounded-full bg-asgar-accent/30 flex items-center justify-center text-asgar-primary">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-[10px] font-extrabold text-asgar-primary uppercase tracking-[0.2em]">Pusat Bantuan</p>
              <p className="text-[10px] text-asgar-carbon/40 px-4 italic font-normal">
                Punya pertanyaan mengenai regulasi? Hubungi tim legal kami melalui forum diskusi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ADARTSection;
