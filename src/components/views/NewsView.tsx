import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { NewsCard } from '../public/NewsCard';
import { NewsDetailModal } from '../public/NewsDetailModal';
import { NewsArticle } from '../../types';
import { Newspaper, Search, Archive, Calendar, User } from 'lucide-react';

export const NewsView: React.FC = () => {
  const { db } = useMadrasah();
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'all',
    'Kegiatan Sekolah',
    'Dunia Madrasah',
    'Keagamaan',
    'Prestasi',
    'Arsip Berita'
  ];

  const filteredNews = db.news
    .filter(n => n.status === 'published')
    .filter(n => {
      const matchCat = activeCategory === 'all' || n.category === activeCategory;
      const matchSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          n.author.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-10">
      {/* Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900 shadow-md">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <Newspaper className="w-4 h-4" />
            <span>Kabar & Dokumentasi Madrasah</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Warta, Pengumuman, & Arsip Berita
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Menyajikan informasi dinamika kegiatan madrasah, prestasi, pembinaan keagamaan, serta dokumentasi arsip artikel dari website lama.
          </p>
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-200 pb-4">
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
              {cat === 'all' ? 'Semua Berita' : cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari berita & artikel..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-stone-300 rounded-lg focus:ring-1 focus:ring-emerald-700 bg-white"
          />
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((article) => (
          <NewsCard
            key={article.id}
            article={article}
            onClick={() => setSelectedArticle(article)}
          />
        ))}
      </div>

      {filteredNews.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-stone-200 text-stone-500 text-sm">
          Tidak ada artikel yang sesuai dengan pencarian "{searchQuery}".
        </div>
      )}

      {/* Article Modal */}
      <NewsDetailModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
};
