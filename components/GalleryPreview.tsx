
import React from 'react';
import { ArrowRight, Plus } from 'lucide-react';

interface GalleryPreviewProps {
  onViewFull: () => void;
}

const previewItems = [
  { url: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f', caption: 'Authentic Tacos', category: 'Favorites' },
  { url: 'https://images.unsplash.com/photo-1624300629298-e9de39c13be5', caption: 'Handmade Sopes', category: 'Signature' },
  { url: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e', caption: 'Chile Relleno', category: 'Regional' },
];

const GalleryPreview: React.FC<GalleryPreviewProps> = ({ onViewFull }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-12">
        <div className="space-y-4 text-center lg:text-left">
          <h3 className="text-red-800 text-[10px] md:text-xs uppercase tracking-[0.5em] font-bold">The Vision</h3>
          <h2 className="text-4xl md:text-6xl font-serif text-slate-900 tracking-tight">Rio Alto in Focus</h2>
        </div>
        <button 
          onClick={onViewFull}
          className="flex items-center justify-center gap-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-red-800 hover:text-slate-900 transition-colors mx-auto lg:mx-0 group"
        >
          View Full Gallery
          <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
        {previewItems.map((img, idx) => (
          <div
            key={idx}
            onClick={onViewFull}
            className="group relative aspect-[4/5] overflow-hidden bg-slate-100 cursor-pointer rounded-sm shadow-sm"
          >
            <img 
              src={`${img.url}?auto=format&fit=crop&q=80&w=800`} 
              alt={img.caption} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
               <Plus className="text-white scale-50 group-hover:scale-100 transition-transform" size={40} />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white/60 text-[8px] uppercase tracking-[0.3em] font-bold mb-1">{img.category}</p>
              <p className="text-white text-xl font-serif italic">{img.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPreview;
