
import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'JPHensley',
    text: 'Absolutely loved this food! Talk about authentic! Everything is made from scratch and with love. The owner came and talked to us and he is so nice—really passionate about the food and providing the best quality and experience.',
    role: 'Local Guide · Google review · retrieved Oct 2025'
  },
  {
    name: 'Brittany Hemmerling',
    text: 'This was a 10/10. The owner was so proud of his food and even taught me my favorite recipe of Chili Rellenos! Everything was delicious and authentic.',
    role: 'Local Guide · Google review · retrieved Oct 2025'
  },
  {
    name: 'joanneleitch',
    text: 'This is the REAL deal!! Truly authentic Central Mexican dishes. Everything is handmade and marinated, nothing from cans. Worth the trip to High River.',
    role: 'Local Guide · Google review · retrieved Oct 2025'
  }
];

const Reviews: React.FC = () => {
  const googleReviewLink = "https://www.google.com/search?q=Rio+Alto+Authentic+Mexican+Food+High+River+AB#lrd=0x5371bc6089e7c4ef:0x87729f6489317287,1,,,";

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20 space-y-4">
        <h3 className="text-red-400 text-xs uppercase tracking-[0.4em] font-bold">Google Praise</h3>
        <h2 className="text-4xl md:text-6xl font-serif italic tracking-tight text-white">What Guests Are Saying</h2>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((rev, i) => (
          <div key={i} className="bg-white/5 backdrop-blur-md p-10 rounded-3xl border border-white/10 hover:border-white/30 transition-all flex flex-col h-full">
            <div className="flex gap-1 text-red-500 mb-8">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-slate-200 font-light italic mb-10 leading-relaxed flex-grow">"{rev.text}"</p>
            <div className="pt-6 border-t border-white/10">
              <p className="font-serif text-xl mb-1 text-white">{rev.name}</p>
              <p className="text-[9px] uppercase tracking-widest text-slate-500 leading-relaxed">{rev.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 flex flex-col items-center gap-6">
        <div className="flex items-center gap-2">
           <span className="text-3xl font-serif text-white">4.6</span>
           <div className="flex gap-0.5 text-red-500">
             {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
           </div>
           <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">· 607 Reviews</span>
        </div>
        <a 
          href={googleReviewLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block py-5 px-12 bg-white text-slate-900 text-xs font-bold uppercase tracking-[0.3em] hover:bg-slate-200 transition-all shadow-2xl"
        >
          Rate us on Google
        </a>
      </div>
    </div>
  );
};

export default Reviews;
