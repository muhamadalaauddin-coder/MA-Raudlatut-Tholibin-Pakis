import React from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { X, Quote, Edit, CheckCircle } from 'lucide-react';

interface HeadmasterSpeechModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEdit?: () => void;
}

export const HeadmasterSpeechModal: React.FC<HeadmasterSpeechModalProps> = ({
  isOpen,
  onClose,
  onOpenEdit
}) => {
  const { db, isAuthenticated } = useMadrasah();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-emerald-950 text-white p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-emerald-300 hover:text-white p-1.5 rounded-lg hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-amber-400 overflow-hidden bg-emerald-900 shrink-0 shadow-md">
              {db.profile.headmasterPhotoUrl ? (
                <img
                  src={db.profile.headmasterPhotoUrl}
                  alt={db.profile.headmasterName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-amber-300 font-serif font-bold text-2xl bg-emerald-900">
                  <span>MA</span>
                </div>
              )}
            </div>

            <div className="text-center sm:text-left space-y-1">
              <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                Sambutan Resmi Pimpinan
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                {db.profile.headmasterName}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-200/90 font-medium">
                {db.profile.headmasterTitle} · MA Raudlatut Tholibin Pakis Tayu
              </p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto space-y-6 text-stone-700 text-sm leading-relaxed">
          {/* Key Quotation Box */}
          <div className="p-4 bg-amber-50/70 border border-amber-200/80 rounded-xl relative">
            <Quote className="w-8 h-8 text-amber-400/50 absolute top-2 right-3" />
            <p className="font-serif italic text-amber-950 text-base leading-relaxed pr-8">
              "Santri MA Raudlatut Tholibin senantiasa dibekali dua sayap peradaban: ketajaman nalar dalam sains dan teknologi, serta keteguhan batin dalam adab dan tradisi salafiyah."
            </p>
          </div>

          {/* Formatted speech content */}
          <div className="prose prose-stone max-w-none text-stone-700 whitespace-pre-line leading-loose text-[14.5px]">
            {db.profile.headmasterSpeech}
          </div>

          {/* Official Signoff Box */}
          <div className="pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
            <div>
              <div className="font-semibold text-stone-800">{db.profile.headmasterName}</div>
              <div>{db.profile.headmasterTitle}</div>
            </div>
            
            <div className="flex items-center gap-3">
              {isAuthenticated && onOpenEdit && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenEdit();
                  }}
                  className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-semibold hover:bg-emerald-100 flex items-center gap-1.5"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit Sambutan di CMS</span>
                </button>
              )}
              <button
                onClick={onClose}
                className="px-4 py-2 bg-stone-100 text-stone-700 hover:bg-stone-200 rounded-lg font-medium transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
