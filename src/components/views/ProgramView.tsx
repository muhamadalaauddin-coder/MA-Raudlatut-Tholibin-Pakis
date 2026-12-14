import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  Sparkles, BookOpen, Scissors, Monitor, Trophy, 
  GraduationCap, CheckCircle2, ChevronRight, Filter 
} from 'lucide-react';

export const ProgramView: React.FC = () => {
  const { db } = useMadrasah();
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const categories = [
    'all',
    'Keagamaan & Salaf',
    'Keterampilan & Vokasi',
    'Teknologi & Digital',
    'Akademik & Sains',
    'Karakter & Olahraga',
    'Ekstrakurikuler'
  ];

  const filteredPrograms = db.programs.filter((prog) => {
    const matchCat = filterCategory === 'all' || prog.category === filterCategory;
    const matchStat = filterStatus === 'all' || prog.status === filterStatus;
    return matchCat && matchStat;
  });

  const getStatusBadge = (status: 'aktif' | 'pengembangan' | 'arsip') => {
    switch (status) {
      case 'aktif':
        return <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800">Status: Aktif Berjalan</span>;
      case 'pengembangan':
        return <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-amber-100 text-amber-800">Status: Tahap Pengembangan</span>;
      case 'arsip':
        return <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-stone-100 text-stone-600">Status: Arsip Program</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-10">
      {/* Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900 shadow-md">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Program & Keunggulan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Program Madrasah: Salaf, Vokasi, & Sains
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Pengembangan kurikulum dan keterampilan santri terstruktur dengan status aktif, pengembangan, dan dokumentasi program historis madrasah.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                filterCategory === cat
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:text-stone-900 hover:bg-stone-200/70'
              }`}
            >
              {cat === 'all' ? 'Semua Kategori' : cat}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-stone-500 font-medium">Status:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-xs px-2.5 py-1.5 border border-stone-300 rounded-lg bg-white font-medium focus:ring-1 focus:ring-emerald-700"
          >
            <option value="all">Semua Status</option>
            <option value="aktif">Aktif</option>
            <option value="pengembangan">Pengembangan</option>
            <option value="arsip">Arsip</option>
          </select>
        </div>
      </div>

      {/* Program Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPrograms.map((prog) => (
          <div
            key={prog.id}
            className="bg-white rounded-2xl border border-stone-200/90 shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between"
          >
            {/* Top Media if available */}
            {prog.photoUrl && (
              <div className="aspect-[16/8] w-full overflow-hidden bg-stone-100">
                <img
                  src={prog.photoUrl}
                  alt={prog.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                    {prog.category}
                  </span>
                  {getStatusBadge(prog.status)}
                </div>

                <h3 className="font-serif font-bold text-xl text-stone-900">
                  {prog.title}
                </h3>

                <p className="text-xs font-serif italic text-amber-900 bg-amber-50/70 p-3 rounded-lg border border-amber-200/60 leading-relaxed">
                  "{prog.tagline}"
                </p>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {prog.description}
                </p>
              </div>

              {/* Highlights */}
              {prog.curriculumHighlights && prog.curriculumHighlights.length > 0 && (
                <div className="pt-4 border-t border-stone-100 space-y-2">
                  <div className="text-[11px] font-semibold text-stone-700">Materi & Pilar Utama:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone-600">
                    {prog.curriculumHighlights.map((hl, idx) => (
                      <div key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span className="truncate">{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
