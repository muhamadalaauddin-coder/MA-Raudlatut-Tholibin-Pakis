import React, { useState } from 'react';
import { NewsArticle } from '../../types';
import { X, Calendar, User, Eye, Camera, ZoomIn } from 'lucide-react';

interface NewsDetailModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export const NewsDetailModal: React.FC<NewsDetailModalProps> = ({ article, onClose }) => {
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);

  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/75 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Top Bar */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50 shrink-0">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded">
              {article.category}
            </span>
            <span aria-hidden="true" className="text-stone-300">/</span>
            <span className="text-stone-500">{article.publishDate}</span>
          </div>

          <button
            onClick={onClose}
            className="text-stone-500 hover:text-stone-900 p-1.5 rounded-lg hover:bg-stone-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-tight">
            {article.title}
          </h2>

          <div className="flex items-center gap-4 text-xs text-stone-500 border-b border-stone-100 pb-4">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-emerald-700" />
              <span>Penulis: <strong>{article.author}</strong></span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-700" />
              <span>Tanggal: {article.publishDate}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-emerald-700" />
              <span className="tabular-nums">{article.views} pembaca</span>
            </span>
          </div>

          {/* Featured Image */}
          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-stone-100 shadow-xs relative">
            <img
              src={article.thumbnailUrl}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => setLightboxPhoto(article.thumbnailUrl)}
            />
          </div>

          {/* Excerpt Lead */}
          <p className="text-base font-serif italic text-stone-700 bg-amber-50/50 p-4 rounded-xl border border-amber-200/50 leading-relaxed">
            "{article.excerpt}"
          </p>

          {/* Content Body */}
          <div className="prose prose-stone max-w-none text-stone-800 text-[15px] leading-relaxed whitespace-pre-line">
            {article.content}
          </div>

          {/* Additional Documentation Photos Gallery */}
          {article.photos && article.photos.length > 0 && (
            <div className="pt-6 border-t border-stone-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-stone-900 uppercase tracking-wider">
                <Camera className="w-4 h-4 text-emerald-700" />
                <span>Dokumentasi Foto Kegiatan ({article.photos.length} Foto)</span>
              </div>
              <p className="text-xs text-stone-500">Klik pada foto untuk memperbesar tampilan.</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {article.photos.map((photo, idx) => (
                  <div
                    key={idx}
                    onClick={() => setLightboxPhoto(photo)}
                    className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-stone-200 bg-stone-100 cursor-pointer shadow-xs hover:shadow-md transition-all"
                  >
                    <img
                      src={photo}
                      alt={`${article.title} - Dokumentasi ${idx + 1}`}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <ZoomIn className="w-5 h-5 text-amber-300" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-200 bg-stone-50 flex items-center justify-between text-xs text-stone-500 shrink-0">
          <span>MA Raudlatut Tholibin Pakis Tayu Pati</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-lg font-medium transition-colors"
          >
            Tutup
          </button>
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div 
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-xl shadow-2xl">
            <button
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-3 right-3 text-white bg-black/60 hover:bg-black/90 p-2 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxPhoto}
              alt="Perbesar Foto"
              className="w-full h-full max-h-[85vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
