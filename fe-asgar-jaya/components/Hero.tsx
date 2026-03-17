
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1596401057633-531035ef2396?q=80&w=2070&auto=format&fit=crop" 
          alt="Garut Swiss Van Java"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-white"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-extrabold text-white mb-6 drop-shadow-lg tracking-tighter">
          Asgar Jaya
        </h1>
        <p className="text-xl md:text-2xl text-asgar-accent mb-10 font-normal tracking-wide leading-relaxed">
          Silih Asah, Silih Asih, Silih Asuh, Silih Jeujeuhkeun.
          <br />
          <span className="italic text-white">Menjunjung Harmoni Garut di Swiss Van Java.</span>
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-asgar-primary text-white px-8 py-4 rounded-full font-bold shadow-xl hover:bg-asgar-accent hover:text-asgar-primary transition transform hover:scale-105">
            Jelajahi Organisasi
          </button>
          <button className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold hover:bg-white/20 transition transform hover:scale-105">
            Gabung Komunitas
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
