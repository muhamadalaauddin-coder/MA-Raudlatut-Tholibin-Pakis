import React from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  ArrowRight, BookOpen, Award, Sparkles, 
  CheckCircle2, ShieldCheck, ChevronRight 
} from 'lucide-react';

interface HeroProps {
  onNavigate: (view: string) => void;
  onOpenSambutan: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenSambutan }) => {
  const { db } = useMadrasah();

  return (
    <section className="relative bg-emerald-950 text-white overflow-hidden border-b border-emerald-900/50">
      {/* Background Decorative Accents */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px]"></div>
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-emerald-600/20 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Quiet Kickers */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300 font-medium">
              <span className="uppercase tracking-widest">{db.settings.heroBadgeText}</span>
              <span aria-hidden="true" className="text-emerald-500">·</span>
              <span>Terakreditasi {db.profile.accreditation}</span>
              <span aria-hidden="true" className="text-emerald-500">·</span>
              <span>Kemenag & LP Ma'arif NU</span>
            </div>

            {/* Display Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.15] text-balance">
              {db.settings.heroHeadline}
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-emerald-100/90 font-light leading-relaxed max-w-2xl">
              {db.settings.heroSubheadline}. Mengokohkan aqidah Ahlussunnah Wal Jama’ah dan khazanah keilmuan salafiyah, dipadukan keunggulan IPTEK modern dan kecakapan vokasi mandiri.
            </p>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={db.pmbm.externalRegistrationUrl || db.settings.pmbmDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 text-sm font-semibold text-emerald-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2 group cursor-pointer"
              >
                <span>Pendaftaran Santri Baru (PMBM)</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={() => onNavigate('profil')}
                className="px-5 py-3 text-sm font-medium text-white bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-700/80 rounded-lg transition-colors cursor-pointer"
              >
                Profil Madrasah
              </button>

              <button
                onClick={onOpenSambutan}
                className="px-4 py-3 text-sm font-medium text-amber-300 hover:text-amber-200 transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Sambutan Kepala</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Slogan Badges */}
            <div className="pt-4 border-t border-emerald-900/60 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-emerald-200/90">
              {db.profile.slogans.primary.map((slogan, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{slogan}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image Feature Anchor */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-emerald-700/60 shadow-2xl bg-emerald-900/50 group">
              <div className="aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/src/assets/images/hero_madrasah_building_1797217769249.jpg"
                  alt="Kampus Gedung MA Raudlatut Tholibin Pakis Tayu"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Scrim Overlay with Caption */}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-emerald-950 via-emerald-950/80 to-transparent">
                <div className="text-amber-300 text-xs font-semibold uppercase tracking-wider">
                  Kampus Edukasi Salaf Modern
                </div>
                <div className="text-white font-serif font-bold text-base leading-tight mt-0.5">
                  Gedung MA Raudlatut Tholibin Pakis Tayu
                </div>
                <div className="text-emerald-200/80 text-xs mt-1">
                  Jl. Raya Tayu–Pati KM 03, Pakis, Tayu, Pati
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 4-Item KPI Proof Strip */}
        <div className="mt-12 pt-8 border-t border-emerald-900/60 grid grid-cols-2 lg:grid-cols-4 gap-6 text-emerald-100">
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold font-serif text-amber-400 tabular-nums">
              {db.profile.accreditation || 'B'}
            </div>
            <div className="text-xs text-emerald-200/80">Akreditasi Resmi BAN-PDM</div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold font-serif text-amber-400 tabular-nums">
              2018
            </div>
            <div className="text-xs text-emerald-200/80">Penerapan CBT Mandiri</div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold font-serif text-amber-400 tabular-nums">
              12 Fasilitas
            </div>
            <div className="text-xs text-emerald-200/80">Sarana Edukasi Lengkap</div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold font-serif text-amber-400 tabular-nums">
              Internasional
            </div>
            <div className="text-xs text-emerald-200/80">Silver Award TIMO 2026</div>
          </div>
        </div>

      </div>
    </section>
  );
};
