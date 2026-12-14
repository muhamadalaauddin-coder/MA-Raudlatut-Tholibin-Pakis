import React from 'react';
import { Achievement } from '../../types';
import { Award, Trophy, Medal, Calendar, User, ExternalLink } from 'lucide-react';

interface AchievementCardProps {
  achievement: Achievement;
  onClick?: () => void;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({ achievement, onClick }) => {
  const getBadgeColor = (award: string) => {
    if (award.toLowerCase().includes('silver') || award.toLowerCase().includes('perak')) {
      return 'text-slate-700 bg-slate-100 border-slate-300';
    }
    if (award.toLowerCase().includes('emas') || award.toLowerCase().includes('gold') || award.toLowerCase().includes('juara 1')) {
      return 'text-amber-800 bg-amber-50 border-amber-300';
    }
    return 'text-emerald-800 bg-emerald-50 border-emerald-300';
  };

  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Top Image or Trophy Visual */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <img
          src={achievement.photoUrl || '/src/assets/images/achievement_students_trophy_1797217770178.jpg'}
          alt={achievement.competitionName}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded text-[11px] font-semibold bg-white/95 backdrop-blur-xs text-emerald-950 border border-stone-200 shadow-xs">
          Tingkat {achievement.level}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Unboxed Metadata Strip */}
          <div className="flex items-center gap-2 text-[11px] text-stone-500 mb-1.5">
            <span className="font-semibold text-emerald-800">{achievement.category}</span>
            <span aria-hidden="true">·</span>
            <span>Tahun {achievement.year}</span>
          </div>

          <h3 className="font-serif font-bold text-base text-stone-900 group-hover:text-emerald-900 transition-colors line-clamp-2">
            {achievement.competitionName}
          </h3>

          <div className="mt-3 p-2.5 bg-amber-50/70 rounded-lg border border-amber-200/60 flex items-center gap-2.5">
            <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="text-xs font-bold text-amber-950">
              {achievement.award}
            </span>
          </div>
        </div>

        {/* Student & Class Info */}
        <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
          <div className="flex items-center gap-1.5 truncate">
            <User className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span className="font-medium text-stone-800 truncate">{achievement.studentName}</span>
          </div>
          <span className="text-stone-400 shrink-0 ml-2">Kelas: {achievement.studentClass}</span>
        </div>
      </div>
    </div>
  );
};
