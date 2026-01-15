
import React from 'react';
import { ARTISAN_MASKS } from '../constants';
import { ShoppingBag, Info } from 'lucide-react';

const ArtisanGallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 container mx-auto px-6">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="bg-terracotta/20 p-3 rounded-full mb-6">
          <ShoppingBag className="text-terracotta w-6 h-6" />
        </div>
        <h2 className="font-serif text-4xl md:text-5xl mb-4">Artisan Boutique</h2>
        <p className="text-white/60 max-w-xl">
          Take a piece of history home. Each mask is hand-carved from sustainable 'Kaduru' wood by local masters.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {ARTISAN_MASKS.map((mask) => (
          <div key={mask.id} className="relative group perspective-1000">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden glass transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(192,64,0,0.3)]">
              <img 
                src={mask.imageUrl} 
                alt={mask.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Meaning Hover Overlay */}
              <div className="absolute inset-0 glass opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center p-8 text-center translate-y-4 group-hover:translate-y-0 transition-transform">
                <Info className="w-10 h-10 text-gold mx-auto mb-4" />
                <h4 className="font-serif text-2xl mb-4 text-gold">{mask.name}</h4>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  {mask.meaning}
                </p>
                <button className="bg-white text-jungle font-bold py-3 px-6 rounded-full text-sm hover:bg-gold transition-colors">
                  Learn More
                </button>
              </div>
            </div>
            
            <div className="mt-6 flex justify-between items-center px-2">
              <span className="font-bold text-lg">{mask.name}</span>
              <span className="text-gold font-serif italic">Authentic Ritual Mask</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-20 glass p-10 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-8 border-gold/20 bg-gold/5">
        <div className="max-w-md">
          <h3 className="font-serif text-3xl mb-2">Private Workshops</h3>
          <p className="text-white/60">Learn the ancient art of mask carving from our master craftsmen in a hands-on session.</p>
        </div>
        <button className="bg-gold text-jungle px-8 py-4 rounded-full font-black hover:scale-105 transition-all">
          ENQUIRE NOW
        </button>
      </div>
    </section>
  );
};

export default ArtisanGallery;
