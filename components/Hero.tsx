
import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface HeroProps {
  onMenuClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onMenuClick }) => {
  const scrollToAbout = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#about');
    if (target) {
      const offset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative h-[100svh] w-full overflow-hidden bg-slate-950 flex flex-col justify-center items-center">
      {/* Background - High-quality authentic atmosphere */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=2000" 
          alt="Rio Alto Kitchen" 
          className="w-full h-full object-cover opacity-60 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/90"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col items-center justify-center">
        <div className="space-y-6 md:space-y-10 text-center flex flex-col items-center">
          
          {/* Header Badge */}
          <div className="flex items-center justify-center gap-4 md:gap-6 animate-in fade-in slide-in-from-top-4 duration-1000">
            <div className="h-[1px] w-8 md:w-16 bg-red-600"></div>
            <span className="text-white text-[9px] md:text-xs uppercase tracking-[0.5em] font-bold">Est. 2012 · High River</span>
            <div className="h-[1px] w-8 md:w-16 bg-red-600"></div>
          </div>
          
          {/* Main Titles */}
          <div className="animate-in zoom-in-95 duration-1000 delay-200">
            <h1 className="text-white text-6xl sm:text-8xl md:text-[9rem] lg:text-[11rem] font-serif font-black leading-[0.9] tracking-tighter mb-2">
              Mexican
            </h1>
            <h2 className="text-red-600 text-4xl sm:text-6xl md:text-[6rem] lg:text-[7rem] font-serif italic font-light opacity-90 -mt-2 md:-mt-4">
              Soul Food
            </h2>
          </div>
          
          {/* Tagline */}
          <p className="text-white/80 max-w-2xl text-sm md:text-xl font-light leading-relaxed px-4 animate-in fade-in duration-1000 delay-500">
            Hand-pressed tortillas. Sizzling flame-grilled beef. <br className="hidden md:block" /> A decade of tradition in every bite.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 w-full sm:w-auto pt-4 md:pt-6 animate-in slide-in-from-bottom-8 duration-1000 delay-700">
            <button 
              onClick={onMenuClick}
              className="group w-full sm:w-auto px-10 md:px-16 py-4 md:py-5 bg-red-800 text-white font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-white hover:text-slate-950 transition-all shadow-2xl rounded-sm flex items-center justify-center gap-2"
            >
              Menu <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="#visit" 
              className="w-full sm:w-auto px-10 md:px-16 py-4 md:py-5 border border-white/30 text-white font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-white hover:text-slate-950 transition-all flex items-center justify-center gap-2 backdrop-blur-sm rounded-sm"
            >
              Find Us
            </a>
          </div>
        </div>
      </div>

      {/* Down Indicator */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <button 
          onClick={scrollToAbout}
          className="text-white/30 hover:text-white transition-colors"
        >
          <ChevronDown size={32} strokeWidth={1} />
        </button>
      </div>

      <style>{`
        @keyframes ken-burns {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-ken-burns {
          animation: ken-burns 20s ease-in-out infinite alternate;
        }
      `}</style>
    </div>
  );
};

export default Hero;
