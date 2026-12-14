import React from 'react';
import { Facility } from '../../types';
import { 
  Tv, Monitor, Headphones, FlaskConical, Scissors, 
  Trophy, BookOpen, HeartPulse, Store, Building, Moon, Home, Sparkles 
} from 'lucide-react';

interface FacilityCardProps {
  facility: Facility;
  onClick?: () => void;
}

export const FacilityCard: React.FC<FacilityCardProps> = ({ facility, onClick }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Tv': return <Tv className="w-5 h-5" />;
      case 'Monitor': return <Monitor className="w-5 h-5" />;
      case 'Headphones': return <Headphones className="w-5 h-5" />;
      case 'FlaskConical': return <FlaskConical className="w-5 h-5" />;
      case 'Scissors': return <Scissors className="w-5 h-5" />;
      case 'Trophy': return <Trophy className="w-5 h-5" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5" />;
      case 'Store': return <Store className="w-5 h-5" />;
      case 'Building': return <Building className="w-5 h-5" />;
      case 'Moon': return <Moon className="w-5 h-5" />;
      case 'Home': return <Home className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Image Container with Fallback */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <img
          src={facility.photoUrl}
          alt={facility.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
        <div className="absolute top-3 left-3 w-9 h-9 rounded-lg bg-emerald-950/80 backdrop-blur-xs text-amber-400 flex items-center justify-center border border-emerald-800/60 shadow-xs">
          {getIcon(facility.iconName)}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Unboxed clean metadata kicker */}
          <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
            {facility.category}
          </div>
          <h3 className="font-serif font-bold text-base text-stone-900 group-hover:text-emerald-900 transition-colors mt-1">
            {facility.title}
          </h3>
          <p className="text-xs text-stone-600 leading-relaxed mt-2 line-clamp-3">
            {facility.description}
          </p>
        </div>

        <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
          <span className="font-medium text-emerald-700 group-hover:underline">Lihat Informasi Detail →</span>
          {facility.featured && <span className="text-amber-600 font-semibold">Unggulan</span>}
        </div>
      </div>
    </div>
  );
};
