
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingWidget from './components/BookingWidget';
import Storytelling from './components/Storytelling';
import PerformanceShowcase from './components/PerformanceShowcase';
import ArtisanGallery from './components/ArtisanGallery';
import MapSection from './components/MapSection';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-jungle font-sans selection:bg-gold selection:text-jungle overflow-x-hidden">
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="relative z-10">
          <BookingWidget />
          
          <div className="bg-gradient-to-b from-jungle via-[#152e28] to-jungle">
            <Storytelling />
            <PerformanceShowcase />
            <ArtisanGallery />
            <SocialProof />
            <MapSection />
          </div>
        </div>
      </main>

      <Footer />
      
      {/* Structural Data for SEO (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          "name": "Cultural Eye Sigiriya",
          "description": "Cultural dance and drumming show in the heart of Sigiriya.",
          "location": {
            "@type": "Place",
            "name": "Sigiriya, Sri Lanka"
          },
          "event": {
            "@type": "Event",
            "name": "Evening Cultural Performance",
            "startDate": "2024-01-01T18:30",
            "location": "Sigiriya Cultural Center",
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock"
            }
          }
        })}
      </script>
    </div>
  );
};

export default App;
