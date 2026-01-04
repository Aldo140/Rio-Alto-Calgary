
import React from 'react';
import { ShieldCheck, Map } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="space-y-8 md:space-y-12">
          <div className="space-y-3 md:space-y-4">
            <h3 className="text-red-800 text-[10px] md:text-xs uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold">The Heritage</h3>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-slate-900 leading-[1.2] md:leading-[1.1]">
              A Taste of <br/>
              <span className="italic">Every Province</span>
            </h2>
          </div>

          <div className="space-y-6 md:space-y-8">
            <p className="text-slate-600 font-light text-lg md:text-xl leading-relaxed">
              Each of our main courses reflects a different Mexican province, from the unique sauces to the traditional cooking styles that make every plate distinct and authentic.
            </p>
            
            <div className="grid gap-6 md:gap-8">
              <div className="flex gap-4 md:gap-6 items-start">
                <div className="bg-red-50 p-3 md:p-4 text-red-800 rounded-sm shrink-0">
                  <ShieldCheck className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg md:text-xl mb-1 text-slate-900">Never Preprocessed</h4>
                  <p className="text-slate-500 font-light leading-relaxed text-sm italic">"Everything is made from scratch. No cans, just fresh ingredients and traditional techniques."</p>
                </div>
              </div>
              
              <div className="flex gap-4 md:gap-6 items-start">
                <div className="bg-slate-50 p-3 md:p-4 text-slate-900 rounded-sm shrink-0">
                  <Map className="w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg md:text-xl mb-1 text-slate-900">Regional Authenticity</h4>
                  <p className="text-slate-500 font-light leading-relaxed text-sm">Our menu explores the culinary landscape of Mexico City and its surrounding provinces.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 md:pt-8">
              <div className="bg-slate-900 p-8 md:p-12 text-white rounded-sm shadow-xl">
                <p className="font-serif italic text-xl md:text-2xl leading-relaxed mb-6">
                  "Since 2012, owner Héctor López has remained dedicated to bringing the heart of Central Mexico to High River."
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-px w-8 md:w-12 bg-red-800"></div>
                  <span className="text-[8px] md:text-[10px] uppercase tracking-[0.4em] font-bold opacity-60">Serving High River for 13 Years</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative group mt-8 lg:mt-0">
          <div className="aspect-[4/5] bg-slate-200 overflow-hidden shadow-2xl relative">
            <img 
              src="https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=1200" 
              alt="Plated Mexican Cuisine" 
              className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-red-900/10 group-hover:bg-transparent transition-colors"></div>
          </div>
          
          <div className="absolute -top-6 -right-4 md:-top-10 md:-right-10 bg-white p-6 md:p-10 shadow-2xl hidden sm:block max-w-[220px] md:max-w-[280px] border border-slate-100">
            <p className="text-red-800 text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold mb-3 md:mb-4">Local Sourcing</p>
            <h4 className="text-lg md:text-xl font-serif text-slate-900 mb-2">Alberta Beef</h4>
            <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">We exclusively use 90% lean Alberta-raised beef and farm-fresh local vegetables.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
