
import React from 'react';
import { PERFORMANCES } from '../constants';
import { Flame } from 'lucide-react';

const PerformanceShowcase: React.FC = () => {
  return (
    <section id="performances" className="py-24 bg-jungle/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-24 opacity-5 pointer-events-none">
        <Flame className="w-96 h-96 text-gold" />
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-4xl md:text-6xl mb-6">The Three Acts</h2>
            <p className="text-white/60">
              Our performance is a choreographed journey through the rhythmic soul of Sri Lanka. From the first beat of the drum to the final step on the fire.
            </p>
          </div>
          <div className="flex gap-4">
            <span className="text-gold font-bold">Show Duration: 60 Minutes</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PERFORMANCES.map((act) => (
            <div key={act.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] mb-6">
                <img 
                  src={act.imageUrl} 
                  alt={act.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jungle/90 to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6">
                  <span className="bg-gold text-jungle text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                    Featured Act
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-2xl mb-3 group-hover:text-gold transition-colors">{act.title}</h3>
              <p className="text-white/50 leading-relaxed text-sm">{act.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PerformanceShowcase;
