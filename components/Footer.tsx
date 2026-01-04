
import React from 'react';

interface FooterProps {
  onViewChange: (view: 'home' | 'gallery' | 'menu') => void;
}

const Footer: React.FC<FooterProps> = ({ onViewChange }) => {
  const handleAnchorClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onViewChange('home');
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        const offset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-24 px-6 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="space-y-8">
          <button onClick={() => onViewChange('home')} className="flex flex-col text-left">
            <span className="text-2xl font-serif text-white tracking-[0.4em] font-black uppercase leading-none">RIO ALTO</span>
            <span className="text-[10px] uppercase tracking-[0.6em] mt-2 text-red-500 font-bold">Authentic Mexican</span>
          </button>
          <p className="text-sm leading-relaxed max-w-xs font-light text-slate-400 italic">
            "Bringing the heart of Mexico City to High River for over a decade. Every dish tells a story of tradition."
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-serif text-lg mb-8 tracking-widest uppercase">The Spot</h4>
          <div className="space-y-4 font-light text-slate-300">
            <p className="text-sm">118 3 Ave SW, AB T1V 1R3</p>
            <div className="pt-4">
              <a href="tel:4036521261" className="text-white font-serif text-2xl hover:text-red-500 transition-colors leading-none tracking-tight">
                (403) 652-1261
              </a>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg mb-8 tracking-widest uppercase">The Kitchen</h4>
          <div className="text-sm space-y-4 text-slate-300 font-light">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Mon – Sat</span>
              <span className="text-white font-medium">11am – Late</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Sunday</span>
              <span>Rest & Family</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg mb-8 tracking-widest uppercase">Navigate</h4>
          <div className="flex flex-col gap-4 text-sm font-bold uppercase tracking-[0.3em] text-[10px]">
            <button onClick={() => onViewChange('menu')} className="hover:text-red-500 transition-colors text-left">The Menu</button>
            <button onClick={() => onViewChange('gallery')} className="hover:text-red-500 transition-colors text-left">The Gallery</button>
            <button onClick={(e) => handleAnchorClick(e, '#about')} className="hover:text-red-500 transition-colors text-left">Our Story</button>
            <button onClick={(e) => handleAnchorClick(e, '#visit')} className="hover:text-red-500 transition-colors text-left">Location</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 text-[9px] text-center uppercase tracking-[0.5em] font-bold text-slate-600">
        &copy; {new Date().getFullYear()} Rio Alto High River.
      </div>
    </footer>
  );
};

export default Footer;
