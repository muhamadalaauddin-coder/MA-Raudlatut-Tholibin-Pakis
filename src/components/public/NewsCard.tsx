import React from 'react';
import { NewsArticle } from '../../types';
import { Calendar, User, Eye, ArrowRight, Camera } from 'lucide-react';

interface NewsCardProps {
  article: NewsArticle;
  onClick: () => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, onClick }) => {
  return (
    <article
      onClick={onClick}
      className="group bg-white rounded-xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100">
        <img
          src={article.thumbnailUrl}
          alt={article.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
        <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-emerald-950/85 backdrop-blur-xs text-amber-300 border border-emerald-800/60">
          {article.category}
        </div>
        {article.photos && article.photos.length > 0 && (
          <div className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10.5px] font-semibold bg-black/70 backdrop-blur-xs text-white flex items-center gap-1 shadow-xs">
            <Camera className="w-3 h-3 text-amber-300" />
            <span>+{article.photos.length} Foto</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Unboxed Metadata Strip */}
          <div className="flex items-center gap-2 text-[11px] text-stone-500 mb-2">
            <span>{article.publishDate}</span>
            <span aria-hidden="true">·</span>
            <span>Oleh: {article.author}</span>
          </div>

          <h3 className="font-serif font-bold text-base text-stone-900 group-hover:text-emerald-900 transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h3>

          <p className="text-xs text-stone-600 leading-relaxed mt-2 line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-[11px]">
          <span className="font-semibold text-emerald-800 flex items-center gap-1 group-hover:text-amber-600 transition-colors">
            <span>Baca Selengkapnya</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
          </span>
          <span className="text-stone-400 flex items-center gap-1">
            <Eye className="w-3 h-3" />
            <span className="tabular-nums">{article.views} dilihat</span>
          </span>
        </div>
      </div>
    </article>
  );
};
