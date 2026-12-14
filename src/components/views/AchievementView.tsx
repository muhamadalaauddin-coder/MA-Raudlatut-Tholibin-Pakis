import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { AchievementCard } from '../public/AchievementCard';
import { Trophy, Award, Medal, Sparkles, Filter, Search } from 'lucide-react';

export const AchievementView: React.FC = () => {
  const { db } = useMadrasah();
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const levels = ['all', 'Internasional', 'Provinsi', 'Karesidenan', 'Kabupaten'];

  const filteredAchievements = db.achievements.filter((ach) => {
    const matchLevel = levelFilter === 'all' || ach.level === levelFilter;
    const matchSearch = ach.competitionName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        ach.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        ach.award.toLowerCase().includes(searchQuery.toLowerCase());
    return matchLevel && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-10">
      {/* Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900 shadow-md">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            <span>Rekam Jejak Prestasi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Torehan Prestasi Siswa & Santri Madrasah
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Membuktikan kualitas keilmuan dan ketangguhan fisik santri dalam ajang olimpiade sains internasional (TIMO 2026 Silver Award), kejuaraan matematika, hingga seni bela diri Pencak Silat Pagar Nusa.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {levels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:text-stone-900'
              }`}
            >
              {lvl === 'all' ? 'Semua Tingkat' : `Tingkat ${lvl}`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari prestasi / nama siswa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-stone-300 rounded-lg focus:ring-1 focus:ring-emerald-700 bg-white"
          />
        </div>
      </div>

      {/* Achievement Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAchievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
      </div>

      {filteredAchievements.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-stone-200 text-stone-500 text-sm">
          Tidak ada data prestasi yang cocok dengan kriteria pencarian.
        </div>
      )}
    </div>
  );
};
