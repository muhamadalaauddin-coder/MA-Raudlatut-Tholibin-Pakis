import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { FacilityCard } from '../public/FacilityCard';
import { FacilityDetailModal } from '../public/FacilityDetailModal';
import { Facility } from '../../types';
import { Building, Sparkles, Search, Layers } from 'lucide-react';

export const FacilityView: React.FC = () => {
  const { db } = useMadrasah();
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    'all',
    'Ruang Pembelajaran',
    'Teknologi & Digital',
    'Keterampilan Vokasi',
    'Sains & Eksperimen',
    'Pondok Pesantren',
    'Sumber Belajar',
    'Keagamaan',
    'Pertemuan & Seremoni'
  ];

  const filteredFacilities = db.facilities.filter((fac) => {
    const matchesSearch = fac.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          fac.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || fac.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-10">
      {/* Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900 shadow-md">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <Building className="w-4 h-4" />
            <span>Fasilitas Brosur Resmi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            12 Fasilitas Penunjang Pendidikan Madrasah
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Sarana prasarana representatif dan modern untuk kenyamanan kegiatan belajar mengajar, praktikum sains dan komputer, pembinaan akhlak salafiyah, serta keterampilan vokasi santri.
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-200 pb-4">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:text-stone-900'
              }`}
            >
              {cat === 'all' ? 'Semua Fasilitas (12)' : cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari fasilitas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-stone-300 rounded-lg focus:ring-1 focus:ring-emerald-700 bg-white"
          />
        </div>
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFacilities.map((facility) => (
          <FacilityCard
            key={facility.id}
            facility={facility}
            onClick={() => setSelectedFacility(facility)}
          />
        ))}
      </div>

      {filteredFacilities.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-stone-200 text-stone-500 text-sm">
          Tidak ada fasilitas yang cocok dengan pencarian "{searchQuery}".
        </div>
      )}

      {/* Modal Detail */}
      <FacilityDetailModal
        facility={selectedFacility}
        onClose={() => setSelectedFacility(null)}
      />
    </div>
  );
};
