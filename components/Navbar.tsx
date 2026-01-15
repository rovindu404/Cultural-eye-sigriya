
import React, { useState, useEffect } from 'react';
import { Eye, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Legends', href: '#legends' },
    { name: 'Performances', href: '#performances' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3 glass' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-2 bg-gold/20 rounded-lg group-hover:bg-gold/40 transition-colors">
            <Eye className="w-6 h-6 text-gold" />
          </div>
          <span className="font-serif text-xl md:text-2xl font-bold tracking-tight">CULTURAL EYE</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-gold transition-colors tracking-wide uppercase"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking" 
            className="bg-gold hover:bg-gold/80 text-jungle px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105"
          >
            BOOK NOW
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 py-6 px-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium py-2 border-b border-white/10"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-gold text-jungle text-center py-4 rounded-xl font-bold mt-4"
          >
            BOOK NOW
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
