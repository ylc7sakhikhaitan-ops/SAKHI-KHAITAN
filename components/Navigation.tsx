import React from 'react';
import { Compass, Users, Utensils } from 'lucide-react';
import { Screen } from '../types';

interface NavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentScreen, onNavigate }) => {
  return (
    <nav className="fixed bottom-0 w-full bg-navy text-cream pb-safe pt-2 px-6 shadow-2xl z-50 border-t border-navy-light">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        <button 
          onClick={() => onNavigate(Screen.HOME)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${currentScreen === Screen.HOME ? 'text-gold scale-105' : 'text-cream/60 hover:text-cream'}`}
        >
          <Compass strokeWidth={1.5} size={24} />
          <span className="text-[10px] font-sans tracking-widest uppercase">Discovery</span>
        </button>

        <button 
          onClick={() => onNavigate(Screen.BUDDY)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${currentScreen === Screen.BUDDY ? 'text-gold scale-105' : 'text-cream/60 hover:text-cream'}`}
        >
          <Users strokeWidth={1.5} size={24} />
          <span className="text-[10px] font-sans tracking-widest uppercase">Network</span>
        </button>

        <button 
          onClick={() => onNavigate(Screen.FOOD)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${currentScreen === Screen.FOOD ? 'text-gold scale-105' : 'text-cream/60 hover:text-cream'}`}
        >
          <Utensils strokeWidth={1.5} size={24} />
          <span className="text-[10px] font-sans tracking-widest uppercase">Dining</span>
        </button>
      </div>
      <div className="h-4 w-full"></div> {/* Safe area spacer */}
    </nav>
  );
};
