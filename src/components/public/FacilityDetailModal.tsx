import React from 'react';
import { Facility } from '../../types';
import { X, CheckCircle2, Building, Sparkles } from 'lucide-react';

interface FacilityDetailModalProps {
  facility: Facility | null;
  onClose: () => void;
}

export const FacilityDetailModal: React.FC<FacilityDetailModalProps> = ({ facility, onClose }) => {
  if (!facility) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/75 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        
        {/* Top Image */}
        <div className="relative aspect-[16/9] w-full bg-stone-900">
          <img
            src={facility.photoUrl}
            alt={facility.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white bg-black/60 hover:bg-black/80 p-1.5 rounded-full backdrop-blur-xs transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4 px-3 py-1 bg-emerald-950/90 text-amber-300 text-xs font-semibold rounded-lg border border-emerald-800/60">
            {facility.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif font-bold text-stone-900">
              {facility.title}
            </h2>
            {facility.featured && (
              <span className="text-xs bg-amber-100 text-amber-900 font-semibold px-2.5 py-1 rounded-md">
                Fasilitas Unggulan
              </span>
            )}
          </div>

          <p className="text-sm text-stone-700 leading-relaxed">
            {facility.description}
          </p>

          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2 text-xs text-stone-600">
            <div className="font-semibold text-emerald-950 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Standar Sarana & Prasarana Madrasah Aliyah</span>
            </div>
            <p>
              Fasilitas ini dikelola secara berkala oleh Bagian Sarpras MA Raudlatut Tholibin untuk menjamin kenyamanan belajar, keamanan santri, dan kebersihan lingkungan madrasah.
            </p>
          </div>

          <div className="pt-4 border-t border-stone-200 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors"
            >
              Tutup
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
