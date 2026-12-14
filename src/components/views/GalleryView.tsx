import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { GalleryItem, VideoItem } from '../../types';
import { Image, Video, X, Calendar, Play, ZoomIn, Film } from 'lucide-react';

export const GalleryView: React.FC = () => {
  const { db } = useMadrasah();
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [previewImage, setPreviewImage] = useState<GalleryItem | null>(null);

  const categories = [
    'all',
    'Gedung dan lingkungan madrasah',
    'Kegiatan siswa',
    'Kegiatan pembelajaran',
    'Kegiatan guru',
    'Praktik komputer',
    'Praktik laboratorium',
    'Keterampilan menjahit',
    'Kegiatan keagamaan',
    'Kegiatan pelatihan',
    'Prestasi siswa'
  ];

  const filteredPhotos = db.gallery.filter((item) => {
    return activeCategory === 'all' || item.category === activeCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-10">
      {/* Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900 shadow-md">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <Image className="w-4 h-4" />
            <span>Dokumentasi Visual</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Galeri Foto & Video Kegiatan Madrasah
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Kumpulan dokumentasi otentik sarana madrasah, pembelajaran komputer CBT, praktik menjahit, pengajian kitab salaf, dan prestasi santri.
          </p>
        </div>
      </div>

      {/* Main Mode Switch: Foto vs Video */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('photos')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'photos'
                ? 'bg-emerald-900 text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Image className="w-4 h-4" />
            <span>Galeri Foto ({db.gallery.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('videos')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === 'videos'
                ? 'bg-emerald-900 text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Video Kegiatan ({db.videos.length})</span>
          </button>
        </div>
      </div>

      {/* If Photos */}
      {activeTab === 'photos' && (
        <div className="space-y-6">
          {/* 10 Category Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-amber-500 text-emerald-950 font-bold'
                    : 'bg-stone-100 text-stone-600 hover:text-stone-900'
                }`}
              >
                {cat === 'all' ? 'Semua Kategori' : cat}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setPreviewImage(photo)}
                className="group relative rounded-xl overflow-hidden border border-stone-200 bg-stone-100 aspect-[4/3] cursor-pointer shadow-xs hover:shadow-md transition-all"
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
                  <span className="text-[10px] text-amber-300 uppercase tracking-wider font-semibold">
                    {photo.category}
                  </span>
                  <h4 className="font-serif font-bold text-sm leading-tight mt-0.5">
                    {photo.title}
                  </h4>
                  {photo.caption && (
                    <p className="text-xs text-stone-300 mt-1 line-clamp-2">
                      {photo.caption}
                    </p>
                  )}
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* If Videos */}
      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {db.videos.map((vid) => (
            <div
              key={vid.id}
              className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-xs space-y-4 p-5"
            >
              <div className="aspect-[16/9] w-full rounded-lg overflow-hidden bg-stone-900 flex items-center justify-center relative">
                {/* Embed or Video Thumbnail */}
                <iframe
                  src={vid.youtubeIdOrUrl.replace('watch?v=', 'embed/')}
                  title={vid.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div>
                <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider">
                  {vid.category} · {vid.date}
                </span>
                <h3 className="font-serif font-bold text-lg text-stone-900 mt-1">
                  {vid.title}
                </h3>
                {vid.description && (
                  <p className="text-xs text-stone-600 mt-1">
                    {vid.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs">
          <div className="relative max-w-4xl w-full bg-stone-900 rounded-2xl overflow-hidden shadow-2xl border border-stone-700">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 text-white hover:text-amber-400 p-2 rounded-full bg-black/60 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="max-h-[75vh] flex items-center justify-center bg-black">
              <img
                src={previewImage.imageUrl}
                alt={previewImage.title}
                className="max-h-[75vh] max-w-full object-contain"
              />
            </div>
            <div className="p-5 bg-stone-900 text-white space-y-1">
              <span className="text-xs text-amber-400 uppercase tracking-widest font-semibold">
                {previewImage.category} · {previewImage.date}
              </span>
              <h3 className="font-serif font-bold text-lg text-white">
                {previewImage.title}
              </h3>
              {previewImage.caption && (
                <p className="text-xs text-stone-300">
                  {previewImage.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
