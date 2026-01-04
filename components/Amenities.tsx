
import React from 'react';
import { Wind, Shield, Coffee, Mountain, Dog, Zap } from 'lucide-react';

const amenityItems = [
  {
    icon: <Mountain className="w-6 h-6" strokeWidth={1} />,
    title: "Rooftop Terrace",
    desc: "A stunning outdoor lounge featuring panoramic views of the mountains and city skyline, with dining and lounge areas."
  },
  {
    icon: <Wind className="w-6 h-6" strokeWidth={1} />,
    title: "Air Conditioning",
    desc: "Keep cool year-round with efficient, individually controlled air-conditioning in every suite."
  },
  {
    icon: <Coffee className="w-6 h-6" strokeWidth={1} />,
    title: "Gourmet Kitchens",
    desc: "Miele high-efficiency appliances, stone countertops, and bespoke cabinetry designed for culinary excellence."
  },
  {
    icon: <Zap className="w-6 h-6" strokeWidth={1} />,
    title: "Electric Charging",
    desc: "EV-ready parking stalls and dedicated secure bike storage to support your sustainable lifestyle."
  },
  {
    icon: <Dog className="w-6 h-6" strokeWidth={1} />,
    title: "Pet Friendly",
    desc: "A welcoming environment for your companions, located steps away from Pacific Spirit Park trails."
  },
  {
    icon: <Shield className="w-6 h-6" strokeWidth={1} />,
    title: "Peace of Mind",
    desc: "Secure keyless entry, underground parking, and a dedicated professional management team."
  }
];

const Amenities: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h3 className="text-slate-400 text-xs uppercase tracking-[0.4em] font-bold mb-4">The Collection</h3>
        <h2 className="text-4xl md:text-5xl font-serif text-slate-900 italic">Curated Refinement</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
        {amenityItems.map((item, i) => (
          <div key={i} className="flex flex-col items-start text-left group">
            <div className="mb-6 p-4 bg-slate-900 text-white rounded-full group-hover:scale-110 transition-transform duration-500">
              {item.icon}
            </div>
            <h4 className="text-xl font-serif text-slate-900 mb-3">{item.title}</h4>
            <p className="text-slate-500 font-light leading-relaxed text-sm">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-24 aspect-[21/9] w-full overflow-hidden shadow-xl">
        <img 
          src="https://images.unsplash.com/photo-1512918766675-ed406e39bc1f?auto=format&fit=crop&q=80&w=2000" 
          alt="Rooftop Amenity View" 
          className="w-full h-full object-cover grayscale-[0.3]"
        />
      </div>
    </div>
  );
};

export default Amenities;
