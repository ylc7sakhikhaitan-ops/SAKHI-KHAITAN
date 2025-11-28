import React, { useEffect, useState } from 'react';
import { Venue } from '../types';
import { getCuratedVenues } from '../services/geminiService';
import { Star } from 'lucide-react';

export const FoodScreen: React.FC = () => {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVenues = async () => {
      const data = await getCuratedVenues();
      setVenues(data);
      setLoading(false);
    };
    fetchVenues();
  }, []);

  return (
    <div className="flex flex-col pb-24 animate-fade-in bg-cream min-h-screen">
      <header className="px-6 pt-12 pb-6">
        <span className="text-gold-dim text-xs font-bold tracking-[0.2em] uppercase block mb-2">Curated For You</span>
        <h1 className="font-serif text-3xl text-navy">Food & Drink Explorer</h1>
      </header>

      {/* Filter Tabs (Mock) */}
      <div className="px-6 mb-8 overflow-x-auto no-scrollbar flex gap-3">
        {['Quiet Ambience', 'Solo Dining', 'Tasting Menu', 'Hidden Gems'].map((filter, idx) => (
          <button 
            key={filter} 
            className={`whitespace-nowrap px-4 py-2 border text-xs font-sans tracking-wide transition-colors ${idx === 0 ? 'bg-navy text-cream border-navy' : 'bg-transparent text-navy border-navy/20 hover:border-navy'}`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="px-6 space-y-10">
        {loading ? (
           <div className="space-y-8">
             {[1, 2].map(i => (
               <div key={i} className="animate-pulse">
                 <div className="bg-gray-200 h-48 w-full mb-4"></div>
                 <div className="h-4 bg-gray-200 w-2/3 mb-2"></div>
                 <div className="h-3 bg-gray-200 w-full"></div>
               </div>
             ))}
           </div>
        ) : (
          venues.map((venue) => (
            <div key={venue.id} className="group cursor-pointer">
              <div className="relative mb-4 overflow-hidden shadow-lg">
                <img 
                  src={venue.imageUrl} 
                  alt={venue.name} 
                  className="w-full h-64 object-cover grayscale-[25%] contrast-[0.9] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
                />
                <div className="absolute top-4 left-0 bg-cream px-3 py-1 shadow-md">
                   <span className="text-[10px] font-bold text-navy tracking-widest uppercase">Highly Rated</span>
                </div>
              </div>

              <div className="flex justify-between items-start mb-2">
                <h2 className="font-serif text-2xl text-navy">{venue.name}</h2>
                <div className="flex items-center gap-1 bg-navy text-cream px-2 py-1 rounded-sm">
                  <span className="text-xs font-bold">{venue.rating}</span>
                  <Star size={10} className="fill-gold text-gold" />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                {venue.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-wider text-forest border border-forest/20 px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="font-sans text-navy-light/80 text-sm leading-relaxed border-l-2 border-gold pl-4">
                {venue.description}
              </p>
            </div>
          ))
        )}
      </div>
      
      <div className="px-6 mt-12 mb-6">
         <p className="text-center font-serif text-navy/40 italic text-sm">End of curated list</p>
      </div>
    </div>
  );
};
