import React from 'react';
import { Buddy } from '../types';
import { ShieldCheck, MessageCircle, Star } from 'lucide-react';

const BUDDIES: Buddy[] = [
  {
    id: '1',
    name: 'Eleanor Sterling',
    role: 'Architecture Aficionado',
    description: 'Specializing in Art Deco history and hidden libraries.',
    imageUrl: 'https://picsum.photos/id/64/300/300',
    verified: true,
  },
  {
    id: '2',
    name: 'Julian Vane',
    role: 'Jazz & Vinyl Guide',
    description: 'Access to members-only listening rooms and vintage shops.',
    imageUrl: 'https://picsum.photos/id/91/300/300',
    verified: true,
  },
  {
    id: '3',
    name: 'Clara Delacour',
    role: 'Artisan Market Expert',
    description: 'Finding the finest textiles and handcrafted goods.',
    imageUrl: 'https://picsum.photos/id/338/300/300',
    verified: true,
  }
];

export const BuddyScreen: React.FC = () => {
  return (
    <div className="flex flex-col pb-24 animate-fade-in">
       <header className="px-6 pt-12 pb-8 bg-cream sticky top-0 z-40 border-b border-navy/5 shadow-sm">
        <h1 className="font-serif text-3xl text-navy mb-2">CityBuddy™ Network</h1>
        <div className="flex items-center gap-2 text-forest text-xs font-sans tracking-wide">
          <ShieldCheck size={14} />
          <span>Verified Locals Only</span>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {BUDDIES.map((buddy) => (
          <div key={buddy.id} className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
            <div className="flex flex-row">
              <div className="w-1/3 relative">
                 <img 
                  src={buddy.imageUrl} 
                  alt={buddy.name} 
                  className="w-full h-full object-cover grayscale-[20%] sepia-[10%]"
                 />
                 {buddy.verified && (
                   <div className="absolute bottom-0 left-0 right-0 bg-navy/90 py-1 flex justify-center">
                     <span className="text-[10px] text-gold uppercase tracking-wider">Verified</span>
                   </div>
                 )}
              </div>
              
              <div className="w-2/3 p-4 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg text-navy leading-none mb-1">{buddy.name}</h3>
                  <p className="text-xs text-gold-dim font-bold uppercase tracking-wide mb-3">{buddy.role}</p>
                  <p className="text-sm text-gray-600 font-sans leading-relaxed line-clamp-2">{buddy.description}</p>
                </div>
                
                <div className="mt-4 flex justify-between items-center border-t border-gray-100 pt-3">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} size={10} className="fill-gold text-gold" />)}
                  </div>
                  <button className="text-navy hover:text-gold transition-colors">
                    <MessageCircle size={18} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 mt-4">
        <div className="bg-navy/5 p-4 rounded-sm border-l-2 border-forest">
          <p className="text-xs text-navy/70 font-sans leading-relaxed">
            <span className="font-bold">Safety Note:</span> All interactions are monitored for quality. Your personal details remain anonymous until a booking is confirmed.
          </p>
        </div>
      </div>
    </div>
  );
};
