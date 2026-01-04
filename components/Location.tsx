
import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

const Location: React.FC = () => {
  const mapUrl = "https://www.google.com/maps/dir/?api=1&destination=Rio+Alto+Authentic+Mexican+Food+High+River+AB";

  return (
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-stretch">
      <div className="space-y-12">
        <div>
          <h3 className="text-red-800 text-xs uppercase tracking-[0.4em] font-bold mb-6">Visit Us</h3>
          <h2 className="text-4xl md:text-5xl font-serif text-slate-900 leading-tight">
            Experience Authentic <br/>
            <span className="italic">Mexican Flavors</span>
          </h2>
        </div>

        <div className="space-y-8">
          <div className="flex gap-6 items-start">
            <div className="bg-slate-100 p-4 rounded-full text-red-800">
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="font-serif text-xl mb-1">Location</h4>
              <p className="text-slate-600 font-light">118 3 Ave SW, High River, AB T1V 1R3</p>
              <a 
                href={mapUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-widest text-red-800 mt-2 inline-block border-b border-red-800/30 hover:border-red-800 transition-all"
              >
                Get Directions
              </a>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="bg-slate-100 p-4 rounded-full text-red-800">
              <Clock size={24} />
            </div>
            <div>
              <h4 className="font-serif text-xl mb-1">Hours</h4>
              <p className="text-slate-600 font-light">Mon–Wed: 11am – 8pm</p>
              <p className="text-slate-600 font-light">Thu–Sat: 11am – 9pm</p>
              <p className="text-slate-600 font-light">Sun: Closed</p>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="bg-slate-100 p-4 rounded-full text-red-800">
              <Phone size={24} />
            </div>
            <div>
              <h4 className="font-serif text-xl mb-1">Call Us</h4>
              <a href="tel:4036521261" className="text-slate-600 font-light hover:text-red-800 transition-colors">(403) 652-1261</a>
            </div>
          </div>
        </div>
      </div>

      <a 
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-slate-200 min-h-[500px] relative overflow-hidden group shadow-2xl block rounded-sm"
      >
        <img 
          src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&q=80&w=1200" 
          alt="Rio Alto Experience" 
          className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-red-950/10 group-hover:bg-transparent transition-colors"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="bg-white p-6 shadow-2xl rounded-full animate-pulse group-hover:animate-none group-hover:scale-110 transition-transform">
            <MapPin className="text-red-800" size={40} />
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur px-6 py-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-900">Open in Google Maps</span>
        </div>
      </a>
    </div>
  );
};

export default Location;
