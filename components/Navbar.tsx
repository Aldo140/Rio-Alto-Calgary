
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, UtensilsCrossed } from 'lucide-react';

interface NavbarProps {
  isScrolled: boolean;
  onViewChange: (view: 'home' | 'gallery' | 'menu') => void;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, onViewChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Menu', action: () => onViewChange('menu') },
    { name: 'Gallery', action: () => onViewChange('gallery') },
    { name: 'Our Story', href: '#about' },
    { name: 'Visit', href: '#visit' },
  ];

  const handleLinkClick = (e: React.MouseEvent, link: any) => {
    if (link.action) {
      e.preventDefault();
      link.action();
      setIsOpen(false);
    } else if (link.href) {
      e.preventDefault();
      onViewChange('home'); 
      setTimeout(() => {
        const target = document.querySelector(link.href);
        if (target) {
          const offset = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 100);
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-4 md:px-12 ${
        isScrolled ? 'bg-white py-2 shadow-md text-slate-900 border-b border-slate-100' : 'bg-transparent py-4 md:py-6 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <button 
          onClick={() => onViewChange('home')}
          className="flex items-center gap-3 md:gap-4 group text-left"
        >
          <div className={`p-2 rounded-full transition-all duration-500 overflow-hidden ${isScrolled ? 'bg-red-800 text-white w-10 h-10 shadow-sm' : 'bg-white text-red-800 w-12 h-12 md:w-16 md:h-16 shadow-xl'}`}>
             <UtensilsCrossed size={18} className="w-full h-full p-2 md:p-3" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-2xl font-serif tracking-[0.15em] font-black uppercase leading-none">RIO ALTO</span>
            <span className={`text-[6px] md:text-[7px] uppercase tracking-[0.3em] mt-0.5 md:mt-1 font-bold ${isScrolled ? 'text-slate-400' : 'text-white/60'}`}>Authentic Mexican</span>
          </div>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-10 items-center">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={(e) => handleLinkClick(e, link)}
              className="text-[10px] uppercase tracking-[0.3em] font-bold hover:text-red-600 transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-red-600 transition-all group-hover:w-full"></span>
            </button>
          ))}
          <div className="w-px h-6 bg-current opacity-10 mx-2"></div>
          <a href="tel:4036521261" className={`flex items-center gap-3 px-6 py-3 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase transition-all shadow-sm ${isScrolled ? 'bg-slate-900 text-white hover:bg-red-800' : 'bg-white text-slate-900 hover:bg-red-50'}`}>
            <Phone size={14} />
            (403) 652-1261
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-current"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Full Screen Mobile Menu */}
      <div className={`fixed inset-0 bg-slate-950 text-white z-[200] transition-all duration-500 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} lg:hidden`}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex justify-between items-center border-b border-white/5">
            <div className="flex flex-col">
              <span className="text-xl font-serif tracking-[0.2em] font-black uppercase leading-none">RIO ALTO</span>
              <span className="text-[7px] uppercase tracking-[0.3em] mt-1 font-bold text-white/40">Authentic Mexican</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2">
              <X size={28} strokeWidth={1.5} />
            </button>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center gap-8 md:gap-12">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={(e) => handleLinkClick(e, link)}
                className="text-3xl md:text-5xl font-serif tracking-widest hover:text-red-500 transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="p-10 text-center border-t border-white/5 space-y-6">
            <a href="tel:4036521261" className="flex items-center justify-center gap-4 text-xl md:text-2xl font-serif text-red-500">
              <Phone size={20} />
              (403) 652-1261
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
