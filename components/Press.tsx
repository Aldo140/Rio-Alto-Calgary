
import React from 'react';

const Press: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h3 className="text-red-800 text-xs uppercase tracking-[0.4em] font-bold mb-4">From Our Neighbours</h3>
        <h2 className="text-4xl font-serif text-slate-900 italic">Stories Worth Sharing</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-slate-50 p-12 border-l-4 border-red-800 space-y-6 hover:shadow-xl transition-all group">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400">Community · CBC News</span>
          <h4 className="text-2xl font-serif text-slate-900 group-hover:text-red-800 transition-colors">When the Fiddler Went Missing</h4>
          <p className="text-slate-600 font-light leading-relaxed italic">
            "CBC Calgary had a laugh with us when our four-foot fiddler statue disappeared—owner Héctor López even offered a reward while Heartland fans kept snapping photos."
          </p>
          <a 
            href="https://www.cbc.ca/news/canada/calgary/high-river-rio-alto-mexican-fiddler-statue-stolen-1.4816040" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block text-xs font-bold uppercase tracking-widest border-b border-slate-900 pb-1 hover:text-red-800 hover:border-red-800 transition-all"
          >
            Read on CBC
          </a>
        </div>

        <div className="bg-slate-50 p-12 border-l-4 border-slate-900 space-y-6 hover:shadow-xl transition-all group">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400">Local Guide · Google Reviews</span>
          <h4 className="text-2xl font-serif text-slate-900 group-hover:text-red-800 transition-colors">The Best Authentic Mexican in Alberta</h4>
          <p className="text-slate-600 font-light leading-relaxed italic">
            "Our community spotlight highlights our hand-pressed tortillas, house mole, and how we tailor plates for vegan, gluten-free, and adventurous guests alike."
          </p>
          <a 
            href="https://www.google.com/search?q=Rio+Alto+Authentic+Mexican+Food+reviews" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block text-xs font-bold uppercase tracking-widest border-b border-slate-900 pb-1 hover:text-red-800 hover:border-red-800 transition-all"
          >
            See All Reviews
          </a>
        </div>
      </div>
    </div>
  );
};

export default Press;
