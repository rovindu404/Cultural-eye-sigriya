
import React from 'react';
import { REVIEWS } from '../constants';
import { Star, Instagram } from 'lucide-react';

const SocialProof: React.FC = () => {
  const instaImages = [
    "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1563290259-7d8004f21d37?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1586724237569-f3d021dd4c37?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1620619767323-b95a89183081?auto=format&fit=crop&q=80&w=400"
  ];

  return (
    <section className="py-24 bg-white/5 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Reviews Column */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="font-serif text-3xl md:text-4xl mb-8">What Our Guests Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {REVIEWS.map((review) => (
                <div key={review.id} className="glass p-8 rounded-3xl relative">
                  <div className="flex gap-1 mb-4 text-gold">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-white/80 italic mb-6 leading-relaxed">"{review.comment}"</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm">— {review.user}</span>
                    <span className="text-[10px] uppercase tracking-widest text-white/30 px-3 py-1 border border-white/10 rounded-full">
                      via {review.platform}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Instagram Column */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Instagram className="text-gold" />
              <h2 className="font-serif text-3xl">Live Feed</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {instaImages.map((img, i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer">
                  <img src={img} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="Instagram post" />
                  <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/20 transition-colors" />
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-gold font-bold text-center tracking-widest uppercase cursor-pointer hover:underline">
              #CulturalEyeSigiriya
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
