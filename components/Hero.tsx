
import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with cinematic overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-110"
        style={{ backgroundImage: `linear-gradient(rgba(26, 58, 50, 0.4), rgba(26, 58, 50, 0.9)), url('https://images.unsplash.com/photo-1588598116712-4f3643764b8a?auto=format&fit=crop&q=80&w=1920')` }}
      />
      
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <span className="text-gold font-medium tracking-[0.3em] uppercase mb-4 block animate-bounce">
          Unveil the Eighth Wonder
        </span>
        <h1 className="font-serif text-5xl md:text-8xl font-black mb-6 leading-tight text-shadow-lg">
          Experience the <br /> 
          <span className="text-gold">Legend</span> Tonight
        </h1>
        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Journey through time in the shadows of the Lion Rock. Witness the grandeur of ancient Sri Lankan ritual dance and drumming under the stars.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#booking"
            className="bg-terracotta hover:bg-terracotta/90 text-white px-10 py-5 rounded-full text-lg font-bold transition-all transform hover:-translate-y-1 shadow-2xl w-full sm:w-auto text-center"
          >
            EXPERIENCE TONIGHT
          </a>
          <a 
            href="#legends"
            className="glass hover:bg-white/20 text-white px-10 py-5 rounded-full text-lg font-medium transition-all w-full sm:w-auto text-center"
          >
            THE HISTORY
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
        <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
        <ChevronDown className="animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
