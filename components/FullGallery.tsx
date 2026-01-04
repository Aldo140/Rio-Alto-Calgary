
import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowLeft, Play, Camera, Maximize2 } from 'lucide-react';

interface FullGalleryProps {
  onBack: () => void;
}

const galleryItems = [
  { url: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f', caption: 'Authentic Soft Tacos', category: 'Tacos', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1624300629298-e9de39c13be5', caption: 'Handmade Sopes', category: 'Mains', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e', caption: 'Traditional Chile Relleno', category: 'Mains', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47', caption: 'Mexican Postres', category: 'Desserts', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd', caption: 'Nopal Salad prep', category: 'Sides', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1534352956274-4790f29358ba', caption: 'Sizzling Enchiladas', category: 'Mains', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1565060127062-2e62805f4381', caption: 'Fresh Lime Marg', category: 'Drinks', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1517433367423-c7e5b0f35086', caption: 'Heart of the Cocina', category: 'Ambience', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b', caption: 'Nightlife Vibes', category: 'Ambience', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1615870534521-06103f82110c', caption: 'Tableside Guac', category: 'Sides', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c', caption: 'Our Community', category: 'Ambience', type: 'image' },
  { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836', caption: 'Street Favorites', category: 'Tacos', type: 'image' },
];

const categories = ['All', 'Tacos', 'Mains', 'Sides', 'Desserts', 'Drinks', 'Ambience'];

const FullGallery: React.FC<FullGalleryProps> = ({ onBack }) => {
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
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <div className="pt-24 pb-16 md:pt-40 md:pb-24 px-6 bg-slate-50 border-b border-slate-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-red-800/5 rotate-12 translate-x-1/2 opacity-20 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-red-800 transition-colors mb-12"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <h3 className="text-red-800 text-[10px] uppercase tracking-[0.5em] font-black">La Galería</h3>
              <h1 className="text-6xl md:text-9xl font-serif tracking-tight leading-none">Gallery</h1>
            </div>
            <p className="text-slate-500 font-light italic text-lg md:text-2xl max-w-lg leading-relaxed">
              Explore our vibrant dishes, drinks, and the ambience of our cocina.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Chips - Sticky */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm py-4 md:py-6 overflow-hidden">
        <div className="flex overflow-x-auto gap-3 md:gap-6 px-6 no-scrollbar justify-start md:justify-center scroll-smooth">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-black transition-all border whitespace-nowrap ${
                activeCategory === cat 
                  ? 'bg-slate-900 border-slate-900 text-white shadow-xl scale-105' 
                  : 'bg-white border-slate-200 text-slate-400 hover:border-slate-900 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Creative Masonry Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-32">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {filteredItems.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setLightbox(idx)}
              className="group relative overflow-hidden bg-slate-100 cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-700 break-inside-avoid rounded-3xl"
            >
              <img 
                src={`${img.url}?auto=format&fit=crop&q=80&w=1000`} 
                alt={img.caption} 
                className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/20 text-white">
                  <Maximize2 size={20} />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-10">
                <p className="text-red-500 text-[9px] uppercase tracking-[0.4em] font-bold mb-2">{img.category}</p>
                <p className="text-white text-3xl font-serif italic leading-tight">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div 
          className="fixed inset-0 z-[2000] bg-slate-950 flex items-center justify-center p-4 animate-in fade-in duration-500"
          onClick={() => setLightbox(null)}
        >
          <button onClick={() => setLightbox(null)} className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors z-[2100]">
            <X size={48} strokeWidth={1} />
          </button>

          <div className="relative w-full h-full flex flex-col items-center justify-center max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative group/light shadow-2xl rounded-lg overflow-hidden">
              <img 
                src={`${filteredItems[lightbox].url}?auto=format&fit=crop&q=80&w=2000`} 
                className="max-h-[70vh] md:max-h-[80vh] w-auto object-contain animate-in zoom-in-95 duration-500"
                alt=""
              />
            </div>
            
            <div className="mt-12 text-center text-white px-6">
              <h2 className="text-3xl md:text-5xl font-serif italic mb-4 leading-tight">{filteredItems[lightbox].caption}</h2>
              <div className="flex items-center justify-center gap-4">
                <div className="h-px w-8 bg-red-800"></div>
                <p className="text-[12px] uppercase tracking-[0.5em] text-red-500 font-bold">{filteredItems[lightbox].category}</p>
                <div className="h-px w-8 bg-red-800"></div>
              </div>
            </div>

            <button onClick={prev} className="absolute left-0 md:-left-20 top-1/2 -translate-y-1/2 p-8 text-white/20 hover:text-white transition-all hover:scale-125">
              <ChevronLeft size={64} strokeWidth={1} />
            </button>
            <button onClick={next} className="absolute right-0 md:-right-20 top-1/2 -translate-y-1/2 p-8 text-white/20 hover:text-white transition-all hover:scale-125">
              <ChevronRight size={64} strokeWidth={1} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FullGallery;
