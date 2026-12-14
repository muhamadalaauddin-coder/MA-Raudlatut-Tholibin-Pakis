import React from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  GraduationCap, Monitor, BookOpen, Calendar, 
  CheckCircle2, Laptop, Award, Clock, ArrowRight 
} from 'lucide-react';

interface AcademicViewProps {
  onNavigate: (view: string) => void;
  onOpenPMBM: () => void;
}

export const AcademicView: React.FC<AcademicViewProps> = ({ onNavigate, onOpenPMBM }) => {
  const { db } = useMadrasah();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-12">
      {/* Top Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900 shadow-md">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <GraduationCap className="w-4 h-4" />
            <span>Sistem Akademik Madrasah</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Integrasi Kurikulum Nasional, Salaf, & Vokasi
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Memadukan kurikulum standar Kementerian Agama Republik Indonesia dengan pendalaman kitab salaf mu'tabarah dan keterampilan praktis siap kerja.
          </p>
        </div>
      </div>

      {/* CBT Highlight Section */}
      <div className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200/90 shadow-xs space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <Monitor className="w-4 h-4 text-emerald-700" />
              <span>Program Historis & Unggulan Sejak 2018</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-tight">
              Computer Based Test (CBT) & Asesmen Mandiri
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              MA Raudlatut Tholibin telah menerapkan sistem penilaian ujian berbasis komputer (CBT) secara mandiri sejak tahun 2018. Dengan server lokal yang tangguh dan jaringan LAN gigabit di Laboratorium Komputer, santri terbiasa mengerjakan asesmen formatif, PTS, PAS, hingga ujian akhir secara akurat, objektif, dan paperless.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-stone-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Pelaksanaan Mandiri Sejak 2018</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Hasil Penilaian Real-Time & Transparan</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Dukungan Puluhan PC Spesifikasi Tinggi</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Simulasi Berkelanjutan AKM & ANBK</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-stone-200 shadow-sm aspect-[4/3] bg-stone-100">
              <img
                src="/src/assets/images/facility_computer_lab_1797217770726.jpg"
                alt="Laboratorium Komputer CBT MA Robin"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Peminatan Akademik */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
            Peminatan Jurusan
          </span>
          <h2 className="text-2xl font-serif font-bold text-stone-900 mt-1">
            Struktur Peminatan Peserta Didik
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-stone-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-stone-900 text-lg">MIPA (Matematika & IPA)</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Fokus penguatan Fisika, Kimia, Biologi, Matematika Lanjutan, serta klub olimpiade sains (TIMO & KSM).
            </p>
            <div className="pt-2 text-xs font-semibold text-emerald-800">
              Integrasi: Lab IPA & Komputer
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-stone-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-stone-900 text-lg">IPS (Ilmu Pengetahuan Sosial)</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Fokus penguatan Ekonomi, Sosiologi, Geografi, Sejarah, serta kemandirian kewirausahaan praktis.
            </p>
            <div className="pt-2 text-xs font-semibold text-amber-800">
              Integrasi: Koperasi & Market Day
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-stone-200/90 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-stone-900 text-lg">Keagamaan & Salafiyah</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Fokus pendalaman Nahwu, Shorof, Fiqih, Tafsir, Hadits, Akhlak, serta sinergi asrama Ponpes Nurul Falah.
            </p>
            <div className="pt-2 text-xs font-semibold text-emerald-800">
              Integrasi: Perpustakaan Kitab Salaf
            </div>
          </div>
        </div>
      </div>

      {/* Agenda Akademik & Kalender */}
      <div className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200/90 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Kalender Kegiatan
            </span>
            <h2 className="text-2xl font-serif font-bold text-stone-900 mt-1">
              Agenda Akademik Terdekat
            </h2>
          </div>
          <button
            onClick={onOpenPMBM}
            className="text-xs font-semibold text-emerald-800 hover:underline"
          >
            Daftar Santri Baru →
          </button>
        </div>

        <div className="space-y-3">
          {db.agenda.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-emerald-800 font-semibold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.startDate} {item.endDate && item.endDate !== item.startDate ? `s/d ${item.endDate}` : ''}</span>
                  {item.time && <span>· {item.time}</span>}
                </div>
                <h4 className="font-serif font-bold text-base text-stone-900">
                  {item.title}
                </h4>
                <p className="text-xs text-stone-600">
                  Lokasi: {item.location} {item.description ? `· ${item.description}` : ''}
                </p>
              </div>

              <span className="self-start sm:self-center px-2.5 py-1 text-[11px] font-semibold bg-emerald-100 text-emerald-800 rounded-md shrink-0">
                {item.status === 'upcoming' ? 'Akan Datang' : item.status === 'ongoing' ? 'Sedang Berlangsung' : 'Selesai'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
