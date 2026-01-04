
import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, Droplets, Beer, Coffee, Utensils, Soup as SoupIcon, 
  Salad as SaladIcon, Sun, Flame, Sandwich, Pizza, ShieldCheck, 
  IceCream, Baby, Star, ChevronRight, Clock, Leaf
} from 'lucide-react';

interface FullMenuProps {
  onBack: () => void;
}

const categories = [
  { id: 'cold-drinks', label: 'Cold Drinks', icon: <Droplets className="w-4 h-4" />, sub: 'Refreshments' },
  { id: 'alcoholic', label: 'Alcoholic Drinks', icon: <Beer className="w-4 h-4" />, sub: 'Refreshments' },
  { id: 'hot-drinks', label: 'Hot Drinks', icon: <Coffee className="w-4 h-4" />, sub: 'Refreshments' },
  { id: 'appetizers', label: 'Appetizers', icon: <Utensils className="w-4 h-4" />, sub: 'Starters & Greens' },
  { id: 'soup', label: 'Soup', icon: <SoupIcon className="w-4 h-4" />, sub: 'Starters & Greens' },
  { id: 'salad', label: 'Salad', icon: <SaladIcon className="w-4 h-4" />, sub: 'Starters & Greens' },
  { id: 'lunch', label: 'Lunch', icon: <Sun className="w-4 h-4" />, sub: 'Daytime Plates' },
  { id: 'mains', label: 'Main Course', icon: <Flame className="w-4 h-4" />, sub: 'Daytime Plates' },
  { id: 'tortas', label: 'Tortas', icon: <Sandwich className="w-4 h-4" />, sub: 'Street Favourites' },
  { id: 'tacos', label: 'Soft Tacos', icon: <Pizza className="w-4 h-4" />, sub: 'Street Favourites' },
  { id: 'sides', label: 'Sides', icon: <ShieldCheck className="w-4 h-4" />, sub: 'Sides & Treats' },
  { id: 'dessert', label: 'Dessert', icon: <IceCream className="w-4 h-4" />, sub: 'Sides & Treats' },
  { id: 'kids', label: 'Kids Menu', icon: <Baby className="w-4 h-4" />, sub: 'Kids Menu' },
];

const menuData: Record<string, any[]> = {
  'cold-drinks': [
    { name: 'Cranberry juice with sparkling water', price: '$4.00', desc: 'Cranberry juice brightened with sparkling water and ice.' },
    { name: 'Mango juice with sparkling water', price: '$4.00', desc: 'Sweet mango nectar over ice, topped with sparkling water.' },
    { name: 'Bottle of San Pellegrino', price: '$4.00', desc: 'Refreshing Italian sparkling mineral water.' },
    { name: 'Iced Tea', price: '$3.00', desc: 'House-brewed chilled tea with a hint of citrus.' },
    { name: 'Soft drinks', price: '$3.00', desc: 'Coca-Cola, Diet Coke, Sprite, Ginger Ale, Agua de Jamaica, Horchata, Sidral.', popular: true },
    { name: 'Agua fresca del día', price: '$4.00', desc: 'Summer only - ask server. No free refills.', seasonal: true, popular: true },
  ],
  'alcoholic': [
    { name: 'Corona', price: '$8.00', desc: 'Imported Mexican Beer.' },
    { name: 'Negra Modelo', price: '$8.00', desc: 'Imported Mexican Beer.' },
    { name: 'Modelo Especial', price: '$8.00', desc: 'Imported Mexican Beer.' },
    { name: 'Pacifico', price: '$8.00', desc: 'Imported Mexican Beer.' },
    { name: 'Dos Equis XX', price: '$8.00', desc: 'Imported Mexican Beer.' },
    { name: 'Budweiser', price: '$6.00', desc: 'Domestic Beer.' },
    { name: 'House Red', price: '$10.00', desc: '6oz glass.' },
    { name: 'House White', price: '$10.00', desc: '6oz glass.' },
    { name: 'Sangria', price: '$12.00', desc: '1oz Brandy + 1oz House Red Wine.' },
    { name: 'Lime Margarita', price: '$12.00', desc: '1oz White Tequila (Gold +$1.50).', popular: true },
    { name: 'Mango Margarita', price: '$12.00', desc: '1oz White Tequila (Gold +$1.50).' },
    { name: 'Jalapeño Margarita', price: '$12.00', desc: 'On the rocks with a hint of jalapeño.' },
    { name: 'Bulldog', price: '$14.00', desc: 'Lime margarita with an upside-down Coronita.' },
    { name: 'Submarino', price: '$14.00', desc: 'Upside-down tequila shot w/ lime + a Pacifico beer.' },
    { name: 'Paloma', price: '$14.00', desc: 'Tequila on ice w/ lime, salt & Squirt.' },
    { name: 'Charro Negro', price: '$12.00', desc: '2oz tequila reposado, lime, salt & Coke.' },
    { name: 'Piña Colada', price: '$12.00', desc: '2oz White Rum.' },
  ],
  'hot-drinks': [
    { name: 'Peru medium roast coffee', price: '$4.00', desc: '+ Canadian rye whiskey shot +$4.00.', popular: true },
    { name: 'Peru medium roast espresso', price: '$4.00', desc: 'Single shot of Peru medium roast espresso.' },
    { name: 'Home blend espresso', price: '$4.00', desc: 'Our house espresso blend, smooth and balanced.' },
    { name: 'Cappuccino', price: '$5.00', desc: 'Classic cappuccino with velvety foam.' },
    { name: 'Mocha latte', price: '$5.00', desc: 'Chocolate-infused latte topped with foam.' },
    { name: 'Premium tea', price: '$4.00', desc: 'Selection of premium loose-leaf teas.' },
  ],
  'appetizers': [
    { name: 'Empanadas', price: '$14.00', desc: 'Corn dough filled w/ chicken tinga & cheese; cabbage, pico de gallo, crema fresca. 3 for.', starter: true },
    { name: 'Sopes', price: '$14.00', desc: '3 handmade corn tortillas topped w/ refried beans, potato, chorizo, lettuce, crema, feta, salsa.' },
    { name: 'Flautas', price: '$16.00', desc: '2 homemade corn tortillas (Beef / Chicken / Veggie) w/ special green sauce. Lunch hours only.', lunchOnly: true },
    { name: 'Chorinachos', price: '$16.00', desc: 'Layers of tortilla chips + chorizo, pico, cheese, crema.' },
    { name: 'Five Layer Nacho Dip', price: '$15.00', desc: 'Beans, guac, crema, pico, cheddar, mozzarella, guajillo sauce.' },
    { name: 'Chorizo Queso Fundido', price: '$15.00', desc: 'Chorizo in guajillo sauce, melted cheese, tortilla chips.' },
    { name: 'Homemade Quesadilla', price: '$14.00', desc: 'Corn tortilla w/ roasted poblano, mushrooms, corn, mozzarella, cheddar; side salsa verde. Choice of tortilla: Guajillo, Nopal, Beets, Cactus. Add meat +$3.00.' },
    { name: 'Molletes', price: '$12.00', desc: 'Open-faced sandwich (Beef or Chicken) w/ refried beans, cheddar, pico, salsa verde, crema.' },
    { name: 'Guacamole & Chips', price: '$15.00', desc: 'Fresh house guacamole served with warm tortilla chips.' },
  ],
  'soup': [
    { name: 'Sopa del Día', price: '$12.00', desc: "Ask your server for today's homemade soup." },
    { name: 'Sopa de Tortilla', price: '$12.00', desc: 'Tomato & ancho chile soup, chicken, corn chips, cheddar, avocado, crema.' },
  ],
  'salad': [
    { name: 'Nopales (Cactus Salad)', price: '$13.00', desc: 'Butter lettuce, pickled nopales, red onions, pico, radish, guajillo vinaigrette.' },
    { name: 'Rio Alto Salad', price: '$13.00', desc: 'Romaine, avocados, radishes, apples, red onions, lemon jalapeño creamy dressing.' },
  ],
  'lunch': [
    { name: 'Huevos Rancheros', price: '$15.00', desc: '2 fried eggs on corn tortilla, refried beans, cheddar, salsa verde, rice, crema.' },
    { name: 'Chilaquiles Rio Style', price: '$14.00', desc: 'Corn tortilla chips in salsa, topped with chicken, cheese, onion & crema. Choice of salsa verde or salsa roja.', popular: true },
  ],
  'mains': [
    { name: 'Amigas Enchiladas', price: '$18.50', desc: 'Corn tortillas filled w/ Chicken Tinga, Beef Brisket, Pork or Veggie + salsa verde, salsa roja, mole, or guajillo sauce. Add rice & beans +$3.00.' },
    { name: 'Carne Asada', price: '$30.00', desc: '7oz Mexican style grilled steak + sautéed onions, nopales, 6oz chorizo; side rice, pico, 3 tortillas.' },
    { name: 'Mole', price: '$27.00', desc: 'Stuffed duck with cranberries. Traditional mole sauce (3 chiles, garlic, seeds, cinnamon, chocolate, banana, plantain, spices). Served w/ rice & beans. Check availability.', popular: true },
    { name: 'Chile Relleno', price: '$20.00', desc: 'Chef special — Stuffed poblano w/ smoked gouda, cooked in ancho chili tomato sauce. Served w/ rice & beans.', special: true },
    { name: 'Azteca Lasagna', price: '$20.00', desc: 'Corn tortillas layered w/ beef tenderloin, spinach, caramelized onions, feta, smoked gouda, mascarpone, roasted corn, creamy poblano sauce. Served w/ side salad.' },
    { name: 'Rio Alto Sombrero Platter', price: '$29.00', desc: 'A taste of Mexican antojitos: 2 Empanadas, 2 Hard Tacos, 1 Sope, 2 Enchiladas, 2 Soft Tacos. Served w/ pico & guac.' },
  ],
  'tortas': [
    { name: 'Three Farmers Torta', price: '$16.00', desc: 'Bun, shredded chicken tinga, refried beans, butter lettuce, tomato, avocado, mayo.' },
    { name: 'Ranchero Torta', price: '$16.00', desc: 'Bun, slow-cooked marinated beef, refried beans, butter lettuce, tomato, avocado, chipotle mayo.' },
    { name: 'Crazy Horse', price: '$16.00', desc: 'Bun, refried beans, caramelized onions, roasted pineapple, lettuce, tomato, lime, chipotle mayo. Choice of pork or chorizo.' },
    { name: 'Rio Alto Burritos', price: '$15.00', desc: 'Lunch only — Whole wheat tortilla, refried beans, rice, chipotle mayo, choice of Chicken, Beef, Pork or Veggie. Served with tortilla chips & pico.', lunchOnly: true },
  ],
  'tacos': [
    { name: 'Beef Tacos', price: '$varies', desc: 'Shredded beef, cilantro, onions, lime.' },
    { name: 'Chicken Tacos', price: '$varies', desc: 'Chicken tinga, cilantro, onions, roasted pineapple.' },
    { name: 'Pork Tacos', price: '$varies', desc: 'Roasted pineapple, salsa verde, lime.' },
    { name: 'Chorizo Tacos', price: '$varies', desc: 'Onions, cilantro, lime.' },
    { name: 'Beans Tacos', price: '$varies', desc: 'Refried beans, feta, pico de gallo.' },
    { name: 'Veggie Tacos', price: '$varies', desc: 'Mushrooms, roasted poblano, roasted corn, crema fresca, feta, salsa verde.' },
    { name: 'Cactus Tacos', price: '$varies', desc: 'Fresh cactus, onions, feta, pico de gallo.' },
  ],
  'sides': [
    { name: 'Pico de gallo', price: '$3.50', desc: 'Fresh tomato, onion, cilantro and lime salsa.' },
    { name: 'Crema fresca', price: '$3.50', desc: 'House-made crema fresca.' },
    { name: 'Fresh guacamole', price: '$4.00', desc: 'Freshly mashed avocado with lime and cilantro.' },
    { name: 'Extra chips', price: '$4.00', desc: 'Basket of warm tortilla chips.' },
    { name: 'Side salad', price: '$6.50', desc: 'Mixed greens with chipotle vinaigrette.' },
  ],
  'dessert': [
    { name: 'Churros', price: '$10.00', desc: 'Rolled in cinnamon sugar, served with cream.' },
    { name: 'Mexican Baked Flan', price: '$10.00', desc: 'A creamy rich vanilla custard topped with caramel.' },
    { name: 'Mexican Cheese Tart', price: '$10.00', desc: 'Served with whipped cream and fresh fruit.' },
    { name: 'Impossible Cake', price: '$10.00', desc: 'Two layer cake, chocolate and vanilla flan.' },
    { name: 'Tres Leches Cake', price: '$10.00', desc: 'Vanilla sponge cake soaked in three kinds of milk, served with whipped cream.' },
    { name: 'Rio’s Copa de Ice Cream', price: '$10.00', desc: 'Homemade ice cream with fruit. Ask server for flavor of the day.' },
  ],
  'kids': [
    { name: 'Mexican Quesadilla', price: '$9.00', desc: 'Corn tortilla w/ mixed cheese, tomato slices, crema fresca. Order of 2. Add meat +$3.00.' },
  ]
};

const FullMenu: React.FC<FullMenuProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('mains');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tabElement = document.getElementById(`nav-${activeTab}`);
    if (tabElement && scrollRef.current) {
      const container = scrollRef.current;
      const offset = tabElement.offsetLeft - (container.clientWidth / 2) + (tabElement.clientWidth / 2);
      container.scrollTo({ left: offset, behavior: 'smooth' });
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="pt-24 md:pt-40 pb-16 px-6 relative overflow-hidden bg-slate-50 border-b border-slate-100">
        <div className="max-w-5xl mx-auto relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-red-800 transition-colors mb-10 md:mb-16"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
            <div className="space-y-4">
              <h3 className="text-red-800 text-[10px] uppercase tracking-[0.5em] font-black">Menu de la Casa</h3>
              <h1 className="text-6xl md:text-9xl font-serif tracking-tight leading-none">The Collection</h1>
            </div>
            <div className="max-w-md text-slate-500 font-light text-sm md:text-base italic leading-relaxed">
              Small-batch Mexican cuisine inspired by Mexico City and its surrounding provinces. We use local Alberta beef (90% lean), fresh vegetables from nearby farms, and never use canned or preprocessed ingredients.
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Category Nav */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm overflow-hidden">
        <div 
          ref={scrollRef}
          className="max-w-7xl mx-auto flex overflow-x-auto gap-4 md:gap-10 px-6 py-5 no-scrollbar scroll-smooth"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`nav-${cat.id}`}
              onClick={() => setActiveTab(cat.id)}
              className={`flex flex-col items-center gap-1 transition-all min-w-fit px-2 ${
                activeTab === cat.id ? 'scale-105 opacity-100' : 'opacity-40 hover:opacity-100'
              }`}
            >
              <div className={`p-2 rounded-full mb-1 transition-colors ${activeTab === cat.id ? 'bg-red-800 text-white' : 'bg-slate-100 text-slate-500'}`}>
                {cat.icon}
              </div>
              <span className={`text-[9px] uppercase tracking-widest font-bold whitespace-nowrap ${activeTab === cat.id ? 'text-red-800' : 'text-slate-900'}`}>
                {cat.label}
              </span>
              <span className="text-[7px] uppercase tracking-[0.2em] text-slate-400 font-medium hidden md:block">
                {cat.sub}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:gap-16">
          {menuData[activeTab]?.map((item, i) => (
            <div 
              key={i} 
              className="group animate-in fade-in slide-in-from-bottom-8 duration-700"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div className="flex-1 max-w-2xl">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-2xl md:text-4xl font-serif text-slate-900 group-hover:text-red-800 transition-colors">
                      {item.name}
                    </h4>
                    {item.popular && (
                      <span className="bg-red-50 text-red-800 text-[8px] font-bold uppercase px-2 py-1 rounded-full border border-red-100">Popular Choice</span>
                    )}
                    {item.special && (
                      <span className="bg-orange-50 text-orange-800 text-[8px] font-bold uppercase px-2 py-1 rounded-full border border-orange-100">🔥 House Special</span>
                    )}
                    {item.seasonal && <span className="bg-green-50 text-green-800 text-[8px] font-bold uppercase px-2 py-1 rounded-full border border-green-100">🌿 Seasonal</span>}
                  </div>
                  <p className="text-slate-500 text-base md:text-lg font-light italic leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="flex gap-4 mt-3">
                    {item.starter && <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest flex items-center gap-1">🥗 Perfect Starter</span>}
                    {item.lunchOnly && <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest flex items-center gap-1">🕛 Lunch Only</span>}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-px w-8 md:w-16 bg-slate-200 hidden md:block mt-6"></div>
                  <span className="text-xl md:text-3xl font-serif font-black text-slate-900 mt-2">{item.price}</span>
                </div>
              </div>
              <div className="h-px w-full bg-slate-100 group-hover:bg-red-800/20 transition-all duration-700"></div>
            </div>
          ))}
          
          {activeTab === 'tacos' && (
            <div className="bg-slate-950 text-white p-10 md:p-16 rounded-sm text-center space-y-4 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-red-800/10 rotate-45 translate-x-16 -translate-y-16"></div>
               <h3 className="text-3xl md:text-5xl font-serif italic relative z-10">"Eat as many as you want!"</h3>
               <p className="text-white/40 uppercase tracking-[0.4em] text-[10px] font-bold relative z-10">Order per piece or by platter</p>
               <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-[10px] uppercase tracking-widest font-bold opacity-60">
                 <div>Side Salad $6.50</div>
                 <div>Pico $3.50</div>
                 <div>Crema $3.50</div>
                 <div>Guac $4.00</div>
               </div>
            </div>
          )}
        </div>
      </div>

      <div className="pb-32 px-6">
        <div className="max-w-4xl mx-auto bg-slate-950 rounded-sm p-12 md:p-20 text-center text-white relative overflow-hidden group shadow-2xl">
           <div className="absolute inset-0 bg-red-800/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
           <div className="relative z-10 flex flex-col items-center gap-10">
             <div className="space-y-4">
               <p className="text-red-500 uppercase tracking-[0.4em] font-bold text-xs">Reservations & Takeout</p>
               <h3 className="text-3xl md:text-6xl font-serif leading-tight">Authentic Mexican <br className="hidden md:block"/> in High River</h3>
             </div>
             <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
               <a 
                 href="tel:4036521261"
                 className="px-12 py-5 bg-white text-slate-950 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-red-800 hover:text-white transition-all shadow-xl flex items-center justify-center gap-3"
               >
                 (403) 652-1261
               </a>
               <a 
                 href="https://www.skipthedishes.com/rio-alto"
                 target="_blank"
                 className="px-12 py-5 border border-white/20 text-white rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-slate-900 transition-all flex items-center justify-center gap-3"
               >
                 Order Delivery
               </a>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FullMenu;
