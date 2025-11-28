import React from 'react';
import { Mood } from '../types';
import { CloudSun } from 'lucide-react';

interface MoodCardProps {
  mood: Mood | null;
  loading: boolean;
}

export const MoodCard: React.FC<MoodCardProps> = ({ mood, loading }) => {
  if (loading) {
    return (
      <div className="w-full h-64 bg-cream-dark/20 animate-pulse rounded-sm border border-gold/20 p-6 flex items-center justify-center">
        <span className="font-serif text-navy/40 italic">Curating your day...</span>
      </div>
    );
  }

  if (!mood) return null;

  return (
    <div className="relative w-full bg-cream border border-gold/30 p-8 shadow-lg overflow-hidden group">
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-gold/20"></div>
      <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-gold/20"></div>

      <div className="relative z-10 flex flex-col items-center text-center space-y-4">
        <div className="flex items-center gap-2 text-gold-dim text-sm tracking-widest uppercase font-sans">
          <CloudSun size={16} strokeWidth={1.5} />
          <span>{mood.weather}</span>
        </div>

        <h2 className="font-serif text-3xl text-navy leading-tight">
          {mood.title}
        </h2>
        
        <div className="h-px w-12 bg-gold/50 my-2"></div>

        <h3 className="font-serif text-xl text-forest italic">
          {mood.subtitle}
        </h3>

        <p className="font-sans text-navy-light/80 text-sm leading-relaxed max-w-xs">
          {mood.suggestion}
        </p>
      </div>
    </div>
  );
};
