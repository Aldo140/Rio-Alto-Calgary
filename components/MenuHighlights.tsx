
import React, { useState, useRef, useEffect } from 'react';
import { 
  Coffee, Utensils, Leaf, 
  Beer, Droplets, Pizza, Flame, Star, Clock, ChevronRight
} from 'lucide-react';

const categories = [
  { id: 'mains', label: 'Main Courses', icon: <Flame className="w-4 h-4" /> },
  { id: 'street', label: 'Street Food', icon: <Pizza className="w-4 h-4" /> },
  { id: 'appetizers', label: 'Starters', icon: <Utensils className="w-4 h-4" /> },
  { id: 'cold-drinks', label: 'Cold Drinks', icon: <Droplets className="w-4 h-4" /> },
  { id: 'alcoholic', label: 'Spirits & Beer', icon: <Beer className="w-4 h-4" /> },
  { id: 'hot-drinks', label: 'Hot Drinks', icon: <Coffee className="w-4 h-4" /> },
  { id: 'desserts', label: 'Desserts', icon: <Leaf className="w-4 h-4" /> },
];

const menuData: Record<string, any[]> = {
  'cold-drinks': [
    { name: 'Horchata de la Casa', price: '$4.50', desc: 'Creamy rice milk with cinnamon and a touch of vanilla.', popular: true },
    { name: 'Agua de Jamaica', price: '$4.00', desc: 'Hibiscus flower iced tea, naturally sweet and tart.' },
    { name: 'Mango Sparkling Nectar', price: '$4.00', desc: 'Sweet mango nectar over ice, topped with sparkling water.' },
    { name: 'Mexican Coke', price: '$4.00', desc: 'Traditional cane sugar glass bottle Coke.' },
    { name: 'San Pellegrino', price: '$4.00', desc: 'Refreshing Italian sparkling mineral water.' },
  ],
  'alcoholic': [
    { name: 'Classic Lime Margarita', price: '$12.00', desc: '1oz White Tequila, fresh lime, agave. (Gold +$1.50)', popular: true },
    { name: 'Spicy Jalapeño Margarita', price: '$13.00', desc: 'Infused tequila, house spice mix, fresh lime rimmed with tajin.' },
    { name: 'Imported Mexican Beer', price: '$8.00', desc: 'Corona, Negra Modelo, Modelo Especial, Pacifico, Dos Equis XX.' },
    { name: 'Bulldog Margarita', price: '$15.00', desc: 'A giant lime margarita with a mini Coronita inside.' },
    { name: 'House Sangria', price: '$12.00', desc: 'Red wine, brandy, and a blend of fresh seasonal fruits.' },
  ],
  'appetizers': [
    { name: 'Chicken Tinga Empanadas', price: '$14.00', desc: '3 crispy corn dough pockets filled with smoky chicken & cheese; served with crema.', popular: true },
    { name: 'Chorinachos', price: '$16.00', desc: 'House-made chips layered with spicy chorizo, pico de gallo, and melted cheese blend.' },
    { name: 'Five Layer Dip', price: '$15.00', desc: 'Beans, fresh guac, crema, pico, and melted gouda.' },
    { name: 'Tableside Guacamole', price: '$15.00', desc: 'Avocado mashed to order with cilantro, onions, and serrano peppers.', popular: true },
  ],
  'mains': [
    { name: 'Amigas Enchiladas', price: '$18.50', desc: 'Choose chicken, beef, or pork with salsa verde, roja, or mole.', popular: true },
    { name: 'Carne Asada Style', price: '$30.00', desc: '7oz premium Alberta steak, sautéed onions, nopales, and chorizo.', special: true },
    { name: 'Chile Relleno', price: '$20.00', desc: 'Stuffed poblano with smoked gouda in ancho chili tomato sauce.', special: true },
    { name: 'Azteca Lasagna', price: '$20.00', desc: 'Corn tortilla layers, beef tenderloin, spinach, and mascarpone cheese.' },
    { name: 'Rio Alto Sombrero Platter', price: '$29.00', desc: 'The ultimate sampler: Empanadas, Tacos, Sopes, and Enchiladas.', popular: true },
  ],
  'street': [
    { name: 'Birria Tacos', price: '$18.00', desc: 'Slow-cooked beef with consommé for dipping. A neighborhood favorite.', popular: true },
    { name: 'Ranchero Torta', price: '$16.00', desc: 'Authentic bun, marinated beef, avocado, and chipotle mayo.' },
    { name: 'Al Pastor Soft Tacos', price: '$15.00', desc: '3 tacos with marinated pork, pineapple, and fresh cilantro.' },
  ],
  'desserts': [
    { name: 'Artisan Churros', price: '$10.00', desc: 'Rolled in cinnamon sugar, served with warm chocolate ganache.' },
    { name: 'Baked Vanilla Flan', price: '$10.00', desc: 'Creamy custard topped with dark amber caramel.' },
    { name: 'Tres Leches Cake', price: '$10.00', desc: 'Sponge cake soaked in three milks, topped with vanilla bean cream.' },
  ],
  'hot-drinks': [
    { name: 'Peru Medium Roast', price: '$4.00', desc: 'Direct trade beans, smooth and aromatic. Add whiskey +$4.00.' },
    { name: 'Oaxacan Hot Chocolate', price: '$5.50', desc: 'Spiced chocolate whisked with milk for a frothy finish.', popular: true },
  ]
};

const MenuHighlights: React.FC = () => {
  const [activeTab, setActiveTab] = useState('mains');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll the active tab into view on mobile
  useEffect(() => {
    const activeEl = document.getElementById(`tab-${activeTab}`);
    if (activeEl && scrollRef.current) {
      const container = scrollRef.current;
      const scrollLeft = activeEl.offsetLeft - (container.clientWidth / 2) + (activeEl.clientWidth / 2);
      container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }
  }, [activeTab]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="text-center mb-12 md:mb-16 space-y-4">
        <h3 className="text-red-800 text-[10px] md:text-xs uppercase tracking-[0.5em] font-bold">La Cocina</h3>
        <h2 className="text-4xl md:text-6xl font-serif text-slate-900 leading-tight">Explore the Flavors</h2>
        <div className="w-16 h-1 bg-red-800 mx-auto rounded-full"></div>
      </div>

      {/* Categories Navigation - Dynamic and Mobile-First */}
      <div className="sticky top-20 z-40 -mx-4 md:mx-0 mb-12">
        <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-50 to-transparent z-10 md:hidden pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-50 to-transparent z-10 md:hidden pointer-events-none"></div>
        
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto pb-4 gap-2 md:gap-4 no-scrollbar px-6 md:px-0 lg:justify-center scroll-smooth"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`tab-${cat.id}`}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap shadow-sm border ${
                activeTab === cat.id 
                  ? 'bg-slate-900 text-white border-slate-900 ring-4 ring-slate-900/10' 
                  : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
              }`}
            >
              <span className={activeTab === cat.id ? 'text-red-500' : 'text-slate-400'}>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu List - Optimized for mobile readability */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-x-16 md:gap-y-12 min-h-[400px]">
        {menuData[activeTab]?.map((item, i) => (
          <div 
            key={i} 
            className="group relative bg-white md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none shadow-sm md:shadow-none border border-slate-100 md:border-0 md:border-b md:border-slate-200 md:pb-8 transition-all duration-300 hover:bg-white hover:md:translate-x-2 animate-in fade-in slide-in-from-bottom-2"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex justify-between items-start gap-4 mb-2">
              <div className="flex flex-col gap-1.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-lg md:text-xl font-serif text-slate-900 group-hover:text-red-800 transition-colors">
                    {item.name}
                  </h4>
                  {item.popular && (
                    <span className="flex items-center gap-1 bg-red-50 text-red-700 text-[8px] font-bold uppercase px-2 py-0.5 rounded-full tracking-tighter">
                      <Star size={10} fill="currentColor" /> Featured
                    </span>
                  )}
                  {item.special && (
                    <span className="flex items-center gap-1 bg-orange-50 text-orange-700 text-[8px] font-bold uppercase px-2 py-0.5 rounded-full tracking-tighter">
                      Chef's Pick
                    </span>
                  )}
                </div>
                <p className="text-slate-500 text-xs md:text-sm font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="text-right">
                <span className="text-lg md:text-xl font-serif font-black text-slate-900">{item.price}</span>
              </div>
            </div>
            <div className="md:hidden mt-4 flex justify-end">
               <ChevronRight className="text-slate-200 w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 md:mt-24 bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-full bg-red-800/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-bold text-red-500">Traditional Techniques</p>
          <h3 className="text-2xl md:text-4xl font-serif italic">"Every dish is a journey back to Mexico City."</h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <a 
              href="tel:4036521261"
              className="w-full sm:w-auto px-10 py-4 bg-white text-slate-900 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-red-800 hover:text-white transition-all shadow-xl"
            >
              Call to Order
            </a>
            <a 
              href="https://www.skipthedishes.com/rio-alto"
              target="_blank"
              className="text-white/60 hover:text-white font-bold uppercase tracking-[0.2em] text-[10px] transition-all"
            >
              Order for Delivery
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuHighlights;
