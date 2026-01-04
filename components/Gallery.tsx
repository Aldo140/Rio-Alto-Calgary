
import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const galleryItems = [
  { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836', caption: 'Authentic Soft Tacos', category: 'Tacos' },
  { url: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e', caption: 'Handmade Sopes', category: 'Mains' },
  { url: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f', caption: 'Traditonal Chile Relleno', category: 'Mains' },
  { url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47', caption: 'Mexican Postres', category: 'Desserts' },
  { url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd', caption: 'Cactus Nopal Salad', category: 'Sides' },
  { url: 'https://images.unsplash.com/photo-1534352956274-4790f29358ba', caption: 'Classic Enchiladas', category: 'Mains' },
];

const categories = ['All', 'Tacos', 'Mains', 'Sides', 'Desserts'];

const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  const next = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightbox((prev) => (prev !== null ? (prev + 1) % filteredItems.length : null));
  };
  
  const prev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightbox((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null));
  };

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [lightbox]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 md:gap-8 mb-10 md:mb-16">
        <div className="space-y-2 md:space-y-4 text-center lg:text-left">
          <h3 className="text-red-800 text-[10px] md:text-xs uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold">The Gallery</h3>
          <h2 className="text-3xl md:text-6xl font-serif text-slate-900 tracking-tight">Explore Rio Alto</h2>
        </div>
        
        <div className="flex flex-wrap gap-2 md:gap-4 justify-center lg:justify-end">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setLightbox(null);
              }}
              className={`px-3 md:px-4 py-2 text-[9px] md:text-[10px] uppercase tracking-widest font-bold transition-all border-b-2 ${
                activeCategory === cat ? 'border-red-800 text-red-800' : 'border-transparent text-slate-400 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {filteredItems.map((img, idx) => (
          <div
            key={idx}
            onClick={() => setLightbox(idx)}
            className="group relative aspect-square overflow-hidden bg-slate-100 cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 rounded-sm"
          >
            <img 
              src={`${img.url}?auto=format&fit=crop&q=80&w=800`} 
              alt={img.caption} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <Plus className="text-white scale-50 group-hover:scale-100 transition-transform" size={40} />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent translate-y-2 opacity-100 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 transition-all">
              <p className="text-white text-xs font-serif italic">{img.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {lightbox !== null && (
        <div 
          className="fixed inset-0 z-[2000] bg-slate-950/98 flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300"
          onClick={() => setLightbox(null)}
        >
          <button 
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2 z-[2010]"
          >
            {/* Fix: Removed invalid md:size prop and replaced with responsive Tailwind classes */}
            <X strokeWidth={1} className="w-9 h-9 md:w-12 md:h-12" />
          </button>

          <div 
            className="relative w-full h-full flex flex-col items-center justify-center max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={`${filteredItems[lightbox].url}?auto=format&fit=crop&q=80&w=1600`} 
              className="max-h-[70vh] md:max-h-[80vh] w-auto object-contain shadow-2xl animate-zoom-in"
              alt=""
            />
            
            <div className="mt-6 md:mt-8 text-center text-white px-4">
              <p className="text-xl md:text-4xl font-serif italic mb-1 md:mb-2">{filteredItems[lightbox].caption}</p>
              <p className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-white/40">{filteredItems[lightbox].category}</p>
            </div>

            <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 p-2 md:p-4 text-white/30 hover:text-white transition-colors">
              {/* Fix: Removed invalid md:size prop and replaced with responsive Tailwind classes */}
              <ChevronLeft strokeWidth={1} className="w-12 h-12 md:w-16 md:h-16" />
            </button>
            <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 p-2 md:p-4 text-white/30 hover:text-white transition-colors">
              {/* Fix: Removed invalid md:size prop and replaced with responsive Tailwind classes */}
              <ChevronRight strokeWidth={1} className="w-12 h-12 md:w-16 md:h-16" />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes zoom-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-zoom-in {
          animation: zoom-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default Gallery;
