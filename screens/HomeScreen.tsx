import React, { useEffect, useState } from 'react';
import { MoodCard } from '../components/MoodCard';
import { getCityMood } from '../services/geminiService';
import { Mood, Screen } from '../types';
import { MapPin, ArrowRight } from 'lucide-react';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const [mood, setMood] = useState<Mood | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMood = async () => {
      const data = await getCityMood();
      setMood(data);
      setLoading(false);
    };
    fetchMood();
  }, []);

  return (
    <div className="flex flex-col space-y-8 pb-24 animate-fade-in">
      <header className="px-6 pt-12 pb-4">
        <span className="text-gold text-xs font-bold tracking-[0.2em] uppercase block mb-2">Welcome Back</span>
        <h1 className="font-serif text-4xl text-navy">CityPulse</h1>
      </header>

      {/* Hero Section */}
      <section className="px-6">
        <MoodCard mood={mood} loading={loading} />
      </section>

      {/* Feature Access */}
      <section className="px-6 grid grid-cols-1 gap-4">
        <button className="group flex items-center justify-between p-6 bg-navy text-cream hover:bg-navy-light transition-all duration-300 shadow-xl border border-transparent hover:border-gold/30">
          <div className="flex flex-col items-start">
             <span className="font-serif text-xl mb-1 group-hover:text-gold transition-colors">AI Navigation</span>
             <span className="text-xs text-cream/60 font-sans tracking-wide">Scenic Routes Only</span>
          </div>
          <MapPin strokeWidth={1} className="text-gold opacity-80 group-hover:scale-110 transition-transform" />
        </button>

        <div className="grid grid-cols-2 gap-4">
           <button 
             onClick={() => onNavigate(Screen.FOOD)}
             className="flex flex-col justify-between p-5 bg-cream border border-navy/5 hover:border-gold/50 transition-all duration-300 h-32 group"
           >
             <span className="font-serif text-lg text-navy leading-tight group-hover:text-forest transition-colors">Food & <br/> Drink</span>
             <div className="flex justify-end w-full">
                <ArrowRight size={16} className="text-navy/40 group-hover:text-gold transition-colors"/>
             </div>
           </button>

           <button 
              onClick={() => onNavigate(Screen.BUDDY)}
              className="flex flex-col justify-between p-5 bg-forest text-cream border border-transparent hover:border-gold/50 transition-all duration-300 h-32 group"
           >
             <span className="font-serif text-lg leading-tight">CityBuddy™ <br/> Network</span>
             <div className="flex justify-end w-full">
                <ArrowRight size={16} className="text-cream/40 group-hover:text-gold transition-colors"/>
             </div>
           </button>
        </div>
      </section>

      {/* Minimal Map Preview */}
      <section className="px-6">
        <div className="relative w-full h-40 bg-gray-200 overflow-hidden border border-navy/10">
           {/* Abstract Map Styling */}
           <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=40.7128,-74.0060&zoom=14&size=600x300&style=feature:all|element:all|saturation:-100|lightness:20&key=YOUR_API_KEY_HERE')] bg-cover bg-center grayscale opacity-60"></div>
           <div className="absolute inset-0 bg-cream/20 mix-blend-overlay"></div>
           
           <div className="absolute bottom-4 left-4 bg-cream/90 backdrop-blur-sm px-3 py-2 border-l-2 border-gold shadow-sm">
             <p className="font-serif text-navy text-sm">You are in <span className="italic">SoHo</span></p>
           </div>
           
           {/* Decorative Marker */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-4 h-4 bg-navy rounded-full border-2 border-cream shadow-md animate-pulse"></div>
           </div>
        </div>
      </section>
    </div>
  );
};
