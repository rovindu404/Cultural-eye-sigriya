
import React, { useState } from 'react';
import { Calendar, Users, MapPin, CheckCircle } from 'lucide-react';

const BookingWidget: React.FC = () => {
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStatus('loading');
    setTimeout(() => setBookingStatus('success'), 1500);
  };

  if (bookingStatus === 'success') {
    return (
      <div className="glass p-10 rounded-3xl text-center max-w-md mx-auto animate-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>
        <h3 className="font-serif text-3xl mb-4">You're All Set!</h3>
        <p className="text-white/70 mb-8">Your cultural journey starts soon. A confirmation has been sent to your email.</p>
        <button 
          onClick={() => setBookingStatus('idle')}
          className="text-gold font-bold hover:underline"
        >
          Book another experience
        </button>
      </div>
    );
  }

  return (
    <div id="booking" className="max-w-6xl mx-auto px-6 -mt-24 relative z-20">
      <div className="glass p-8 md:p-10 rounded-[2rem] shadow-2xl border border-white/10">
        <div className="mb-8 border-b border-white/10 pb-6">
          <h2 className="font-serif text-3xl md:text-4xl mb-2">Reserve Your Seat</h2>
          <p className="text-white/60">Shows start daily at 6:30 PM</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div className="space-y-3">
            <label className="text-sm font-bold text-gold uppercase tracking-widest flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Date
            </label>
            <input 
              type="date" 
              required
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-4 focus:outline-none focus:border-gold transition-colors text-white"
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-gold uppercase tracking-widest flex items-center gap-2">
              <Users className="w-4 h-4" /> Foreign Guests
            </label>
            <select className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-4 focus:outline-none focus:border-gold transition-colors text-white">
              <option value="0" className="bg-jungle">0 Guests</option>
              <option value="1" className="bg-jungle">1 Guest</option>
              <option value="2" className="bg-jungle">2 Guests</option>
              <option value="3" className="bg-jungle">3 Guests</option>
              <option value="4+" className="bg-jungle">4+ Guests</option>
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-gold uppercase tracking-widest flex items-center gap-2">
              <Users className="w-4 h-4" /> Local Guests
            </label>
            <select className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-4 focus:outline-none focus:border-gold transition-colors text-white">
              <option value="0" className="bg-jungle">0 Guests</option>
              <option value="1" className="bg-jungle">1 Guest</option>
              <option value="2" className="bg-jungle">2 Guests</option>
              <option value="3" className="bg-jungle">3+ Guests</option>
            </select>
          </div>

          <button 
            type="submit"
            disabled={bookingStatus === 'loading'}
            className="bg-gold hover:bg-gold/80 text-jungle font-black py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-xl flex items-center justify-center gap-2"
          >
            {bookingStatus === 'loading' ? 'PROCESSING...' : 'SECURE BOOKING'}
          </button>
        </form>

        <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/50">
          <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gold" /> Sigiriya Cultural Center</span>
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Instant Confirmation</span>
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Cancel anytime up to 24h</span>
        </div>
      </div>
    </div>
  );
};

export default BookingWidget;
