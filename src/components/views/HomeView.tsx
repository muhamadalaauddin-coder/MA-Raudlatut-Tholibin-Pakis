import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { Hero } from '../public/Hero';
import { FacilityCard } from '../public/FacilityCard';
import { AchievementCard } from '../public/AchievementCard';
import { NewsCard } from '../public/NewsCard';
import { HeadmasterSpeechModal } from '../public/HeadmasterSpeechModal';
import { FacilityDetailModal } from '../public/FacilityDetailModal';
import { NewsDetailModal } from '../public/NewsDetailModal';
import { Facility, NewsArticle } from '../../types';
import { 
  ArrowRight, BookOpen, Sparkles, CheckCircle2, Trophy, 
  Monitor, Scissors, Heart, Calendar, Eye, Users, ChevronRight, ExternalLink
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: string) => void;
  onOpenPMBM: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenPMBM }) => {
  const { db } = useMadrasah();
  const [speechModalOpen, setSpeechModalOpen] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  // Top facilities
  const featuredFacilities = db.facilities.slice(0, 6);
  // Top achievements
  const featuredAchievements = db.achievements.slice(0, 4);
  // Recent news
  const recentNews = db.news.filter(n => n.status === 'published').slice(0, 3);

  return (
    <div className="space-y-16 lg:space-y-24 pb-16">
      {/* 1. Hero Section */}
      <Hero 
        onNavigate={onNavigate} 
        onOpenSambutan={() => setSpeechModalOpen(true)} 
      />

      {/* 2. Sambutan Kepala Madrasah Snippet Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Photo & Badges */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border-2 border-emerald-800 bg-emerald-900 shadow-md relative group">
                {db.profile.headmasterPhotoUrl ? (
                  <img
                    src={db.profile.headmasterPhotoUrl}
                    alt={db.profile.headmasterName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-amber-300 font-serif text-3xl font-bold bg-emerald-950">
                    <span>MAR</span>
                    <span className="text-xs font-sans text-emerald-300 mt-1">Kepala Madrasah</span>
                  </div>
                )}
              </div>
              <h3 className="font-serif font-bold text-lg text-emerald-950 mt-4">
                {db.profile.headmasterName}
              </h3>
              <div className="text-xs text-stone-500 font-medium">
                {db.profile.headmasterTitle}
              </div>
              <div className="mt-2 text-[11px] text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200 font-semibold">
                Periode Aktif 2026
              </div>
            </div>

            {/* Right Speech Narrative */}
            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs uppercase tracking-widest text-emerald-800 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>Sambutan Resmi Kepala Madrasah</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-tight">
                Meneguhkan Tradisi Salafiyah, Mengakselerasi Prestasi Global
              </h2>

              <p className="text-stone-600 text-sm sm:text-base leading-relaxed line-clamp-4">
                "Pendidikan di MA Raudlatut Tholibin senantiasa mengintegrasikan keunggulan dalam prestasi akademik dengan kokohnya akhlakul karimah yang berakar pada tradisi salaf. Kami mendidik santri agar adaptif terhadap pesatnya perkembangan ilmu pengetahuan dan teknologi (IPTEK), tanpa meninggalkan identitas keimanan dan ketakwaan (IMTAK)..."
              </p>

              {/* 5 Core Principles Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-stone-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Pendidikan unggul dalam prestasi</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Kokoh dalam akhlakul karimah</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Adaptif perkembangan IPTEK modern</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Sinergi madrasah, pesantren & masyarakat</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  onClick={() => setSpeechModalOpen(true)}
                  className="px-5 py-2.5 bg-emerald-900 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors flex items-center gap-2"
                >
                  <span>Baca Sambutan Lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Visi & Misi Ringkas Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 rounded-2xl text-white p-8 sm:p-12 border border-emerald-800/80 shadow-md">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest">
              Visi Madrasah Terbaru
            </span>
            <blockquote className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-white leading-snug">
              "{db.profile.vision}"
            </blockquote>
            <p className="text-emerald-200/90 text-xs sm:text-sm max-w-xl mx-auto">
              Berdasarkan dokumen brosur resmi dan pedoman mutu MA Raudlatut Tholibin Pakis Tayu Pati.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-emerald-800/70 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-emerald-100">
            <div className="bg-emerald-950/60 p-4 rounded-xl border border-emerald-800/50 space-y-1.5">
              <div className="font-bold text-amber-300 text-sm">01. Profesionalisme GTK</div>
              <p className="text-emerald-200/80 leading-relaxed">
                Meningkatkan kompetensi pedagogik, keilmuan, dan pelayanan tenaga kependidikan secara berkelanjutan.
              </p>
            </div>
            <div className="bg-emerald-950/60 p-4 rounded-xl border border-emerald-800/50 space-y-1.5">
              <div className="font-bold text-amber-300 text-sm">02. Integrasi Kurikulum</div>
              <p className="text-emerald-200/80 leading-relaxed">
                Memadukan standar kurikulum nasional Kemenag dengan kedalaman kajian kitab salaf dan vokasi keterampilan.
              </p>
            </div>
            <div className="bg-emerald-950/60 p-4 rounded-xl border border-emerald-800/50 space-y-1.5">
              <div className="font-bold text-amber-300 text-sm">03. Fasilitas & Kemandirian</div>
              <p className="text-emerald-200/80 leading-relaxed">
                Mengoptimalkan fasilitas laboratorium, ruang menjahit, serta kemandirian bersaing di era desentralisasi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Program Unggulan Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-emerald-800 font-semibold mb-1">
              Program & Keunggulan
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Pengembangan Berkelanjutan Santri
            </h2>
          </div>
          <button
            onClick={() => onNavigate('program')}
            className="text-xs font-semibold text-emerald-800 hover:text-amber-700 flex items-center gap-1 shrink-0"
          >
            <span>Lihat Semua Program</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Salaf */}
          <div className="bg-white p-6 rounded-xl border border-stone-200/90 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-stone-900 text-base">
              Kajian Kitab Salaf
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Pelestari tradisi salafiyah dengan pendalaman nahwu, shorof, fiqih Fathul Qorib, serta sanad keilmuan para masyayikh.
            </p>
            <div className="text-[11px] font-semibold text-emerald-800 pt-2">
              Status: Aktif · Harian
            </div>
          </div>

          {/* Card 2: CBT sejak 2018 */}
          <div className="bg-white p-6 rounded-xl border border-stone-200/90 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <Monitor className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-stone-900 text-base">
              CBT Mandiri (Sejak 2018)
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Pelopor Computer Based Test lokal di Tayu dengan server berkinerja tinggi, menjamin ujian yang transparan dan jujur.
            </p>
            <div className="text-[11px] font-semibold text-emerald-800 pt-2">
              Status: Aktif · Berkelanjutan
            </div>
          </div>

          {/* Card 3: Menjahit & Vokasi */}
          <div className="bg-white p-6 rounded-xl border border-stone-200/90 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <Scissors className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-stone-900 text-base">
              Keterampilan Menjahit
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Pengembang program keterampilan tata busana muslim, pemotongan pola industri, dan bekal kemandirian wirausaha santri.
            </p>
            <div className="text-[11px] font-semibold text-amber-800 pt-2">
              Status: Aktif · Kejuruan
            </div>
          </div>

          {/* Card 4: Olimpiade & Pagar Nusa */}
          <div className="bg-white p-6 rounded-xl border border-stone-200/90 shadow-xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-stone-900 text-base">
              Olimpiade & Pagar Nusa
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Klub olimpiade sains (TIMO Silver 2026) dan seni bela diri santri Pencak Silat Pagar Nusa pembentuk mental kesatria.
            </p>
            <div className="text-[11px] font-semibold text-emerald-800 pt-2">
              Status: Aktif · Berprestasi
            </div>
          </div>
        </div>
      </section>

      {/* 5. 12 Fasilitas Madrasah Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-emerald-800 font-semibold mb-1">
              Fasilitas Terstandar Brosur
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              12 Fasilitas Unggulan Madrasah
            </h2>
          </div>
          <button
            onClick={() => onNavigate('fasilitas')}
            className="text-xs font-semibold text-emerald-800 hover:text-amber-700 flex items-center gap-1 shrink-0"
          >
            <span>Buka Semua 12 Fasilitas</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredFacilities.map((fac) => (
            <FacilityCard 
              key={fac.id} 
              facility={fac} 
              onClick={() => setSelectedFacility(fac)} 
            />
          ))}
        </div>
      </section>

      {/* 6. Prestasi Madrasah Section */}
      <section className="bg-stone-100/70 border-y border-stone-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-emerald-800 font-semibold mb-1">
                Catatan Prestasi Terkini & Arsip
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                Pencapaian Siswa MA Raudlatut Tholibin
              </h2>
            </div>
            <button
              onClick={() => onNavigate('prestasi')}
              className="text-xs font-semibold text-emerald-800 hover:text-amber-700 flex items-center gap-1 shrink-0"
            >
              <span>Lihat Seluruh Arsip Prestasi</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAchievements.map((ach) => (
              <AchievementCard 
                key={ach.id} 
                achievement={ach} 
                onClick={() => onNavigate('prestasi')} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Berita & Kegiatan Madrasah Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-emerald-800 font-semibold mb-1">
              Informasi & Warta Madrasah
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Kabar Terbaru & Dokumentasi Kegiatan
            </h2>
          </div>
          <button
            onClick={() => onNavigate('berita')}
            className="text-xs font-semibold text-emerald-800 hover:text-amber-700 flex items-center gap-1 shrink-0"
          >
            <span>Indeks Berita & Arsip Lama</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentNews.map((article) => (
            <NewsCard
              key={article.id}
              article={article}
              onClick={() => setSelectedArticle(article)}
            />
          ))}
        </div>
      </section>

      {/* 8. PMBM Conversion Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-emerald-950 rounded-2xl p-8 sm:p-12 text-white border border-emerald-900 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="text-amber-400 text-xs font-semibold uppercase tracking-widest">
              PMBM Tahun Ajaran {db.pmbm.academicYear}
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-snug">
              Siap Menjadi Kader Muslim Berakhlak, Berilmu, dan Berprestasi?
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200/90 leading-relaxed">
              Pendaftaran Gelombang 1 telah dibuka. Tersedia beasiswa prestasi bebas SPP dan fasilitas asrama Pondok Pesantren Nurul Falah Pakis Tayu.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={db.pmbm.externalRegistrationUrl || db.settings.pmbmDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 rounded-lg text-xs font-bold shadow-md transition-colors flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Daftar di Portal PMBM Eksternal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={() => onNavigate('pmbm')}
              className="px-5 py-3 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-white rounded-lg text-xs font-medium transition-colors cursor-pointer"
            >
              Syarat & Informasi PMBM
            </button>
          </div>
        </div>
      </section>

      {/* Modals */}
      <HeadmasterSpeechModal
        isOpen={speechModalOpen}
        onClose={() => setSpeechModalOpen(false)}
        onOpenEdit={() => onNavigate('admin')}
      />

      <FacilityDetailModal
        facility={selectedFacility}
        onClose={() => setSelectedFacility(null)}
      />

      <NewsDetailModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
};
