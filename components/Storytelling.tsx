
import React from 'react';

const Storytelling: React.FC = () => {
  return (
    <section id="legends" className="py-24 container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-6xl mb-4">Legends of Kashyapa</h2>
        <div className="h-1 w-24 bg-gold mx-auto mb-6"></div>
        <p className="text-white/60 max-w-2xl mx-auto">
          Unravel the 5th-century saga of King Kashyapa, the visionary who transformed a massive monolith into a celestial palace.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-full">
        {/* Main large item - Lion Paws / Entrance */}
        <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-[2.5rem] min-h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&q=80&w=1200" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            alt="Sigiriya Lion Paws"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-jungle via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-0 p-10">
            <h3 className="font-serif text-3xl mb-4">The Lion's Gateway</h3>
            <p className="text-white/80 leading-relaxed">
              Ascend through the paws of a giant lion. King Kashyapa's fortress was a masterpiece of hydraulic engineering and aesthetic brilliance, floating amidst the clouds.
            </p>
          </div>
        </div>

        {/* Small grid items */}
        <div className="md:col-span-2 glass rounded-[2.5rem] p-10 flex flex-col justify-center">
          <h4 className="text-gold font-bold mb-4 flex items-center gap-2">
            <span className="w-8 h-px bg-gold"></span> THE FRESCOES
          </h4>
          <h3 className="font-serif text-2xl mb-4">Celestial Maidens</h3>
          <p className="text-white/60">
            Admire the vibrant "Sigiriya Maidens," frescoes that have survived 1,500 years of tropical winds, depicting beauty and grace from a forgotten era.
          </p>
        </div>

        <div className="glass rounded-[2.5rem] p-10 relative group overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-serif text-2xl mb-4">Mirror Wall</h3>
            <p className="text-white/60 text-sm">
              An ancient gallery of poetry inscribed by visitors who came from across the world a millennium ago.
            </p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-gold/10 rounded-full blur-3xl" />
        </div>

        <div className="relative group overflow-hidden rounded-[2.5rem] min-h-[200px]">
           <img 
            src="https://images.unsplash.com/photo-1625736312933-21782e2f694a?auto=format&fit=crop&q=80&w=600" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            alt="Sigiriya Water Gardens"
          />
          <div className="absolute inset-0 bg-clay/60 mix-blend-multiply" />
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            <h3 className="font-serif text-2xl mb-2 font-black text-white">Royal Gardens</h3>
            <p className="text-white/90 text-xs font-medium">
              Step through the oldest landscaped gardens in the world.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Storytelling;
