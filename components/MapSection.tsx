
import React from 'react';
import { MapPin, Navigation, Car, Bus } from 'lucide-react';

const MapSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        <div className="flex flex-col justify-center">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Visit Our Sanctuary</h2>
          <p className="text-white/60 mb-10 text-lg">
            Located just 10 minutes away from the main Sigiriya entry point, we offer the perfect evening escape after a day of climbing.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors">
              <div className="bg-gold/20 p-3 rounded-xl h-fit">
                <Car className="text-gold w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold mb-1">From Dambulla</h4>
                <p className="text-sm text-white/50">A 25-minute scenic drive through the forest corridor. Tuk-tuks are readily available.</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors">
              <div className="bg-gold/20 p-3 rounded-xl h-fit">
                <Bus className="text-gold w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold mb-1">Public Transport</h4>
                <p className="text-sm text-white/50">Take the Sigiriya bus from Dambulla main station. We are a 5-minute walk from the drop-off.</p>
              </div>
            </div>

            <div className="flex gap-4 items-center pt-6">
              <div className="flex -space-x-4">
                {[1,2,3].map(i => (
                   <img key={i} src={`https://images.unsplash.com/photo-1594492750823-f6b839947762?auto=format&fit=crop&q=80&w=128&h=128&seed=${i}`} className="w-12 h-12 rounded-full border-4 border-jungle object-cover" />
                ))}
              </div>
              <span className="text-sm text-white/60">Join 500+ visitors every week</span>
            </div>
          </div>
        </div>

        <div className="relative rounded-[2.5rem] overflow-hidden min-h-[400px] shadow-2xl group">
          <img 
            src="https://images.unsplash.com/photo-1581432426303-3467471249c3?auto=format&fit=crop&q=80&w=1200" 
            className="w-full h-full object-cover grayscale opacity-50 contrast-125"
            alt="Sigiriya Landscape"
          />
          <div className="absolute inset-0 bg-jungle/40 group-hover:bg-transparent transition-colors duration-500" />
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gold blur-2xl opacity-50 animate-pulse" />
              <div className="relative bg-gold p-4 rounded-full shadow-2xl">
                <MapPin className="text-jungle w-8 h-8" />
              </div>
            </div>
            <div className="glass mt-4 px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap shadow-xl">
              CULTURAL EYE SIGIRIYA
            </div>
          </div>

          <button className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white text-jungle font-black px-8 py-4 rounded-full flex items-center gap-2 hover:bg-gold transition-all shadow-2xl">
            <Navigation className="w-5 h-5" /> OPEN IN GOOGLE MAPS
          </button>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
