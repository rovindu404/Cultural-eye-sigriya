
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Eye } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-24 pb-12 container mx-auto px-6 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Eye className="w-8 h-8 text-gold" />
            <span className="font-serif text-2xl font-bold">CULTURAL EYE</span>
          </div>
          <p className="text-white/40 text-sm leading-relaxed">
            Preserving and promoting the rich intangible cultural heritage of the Lion Rock fortress since 1998.
          </p>
          <div className="flex gap-4">
            <Facebook className="w-5 h-5 text-white/40 hover:text-gold cursor-pointer" />
            <Instagram className="w-5 h-5 text-white/40 hover:text-gold cursor-pointer" />
            <Twitter className="w-5 h-5 text-white/40 hover:text-gold cursor-pointer" />
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-gold uppercase tracking-widest text-xs">Experience</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="hover:text-white cursor-pointer transition-colors">Drumming Workshop</li>
            <li className="hover:text-white cursor-pointer transition-colors">Ves Dance Training</li>
            <li className="hover:text-white cursor-pointer transition-colors">Evening Performances</li>
            <li className="hover:text-white cursor-pointer transition-colors">Artisan Tours</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-gold uppercase tracking-widest text-xs">Support</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="hover:text-white cursor-pointer transition-colors">Ticket Policy</li>
            <li className="hover:text-white cursor-pointer transition-colors">Group Bookings</li>
            <li className="hover:text-white cursor-pointer transition-colors">Photography Permits</li>
            <li className="hover:text-white cursor-pointer transition-colors">Safety Guidelines</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-gold uppercase tracking-widest text-xs">Quick Contact</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-gold" /> +94 77 123 4567</li>
            <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-gold" /> hello@culturaleye.lk</li>
            <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-gold" /> Main Rd, Sigiriya, LK</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-4">
        <p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">
          &copy; 2024 CULTURAL EYE SIGIRIYA. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-8 text-[10px] text-white/30 uppercase tracking-[0.2em]">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
