import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  Building2, BookOpen, ShieldCheck, Target, Users, 
  Award, CheckCircle2, FileText, MapPin, Phone, Mail, Calendar, Edit 
} from 'lucide-react';

interface ProfileViewProps {
  onNavigate: (view: string) => void;
  onOpenEdit?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onNavigate, onOpenEdit }) => {
  const { db, isAuthenticated } = useMadrasah();
  const [activeTab, setActiveTab] = useState<'identitas' | 'sejarah' | 'visimisi' | 'tujuan' | 'sambutan' | 'struktur' | 'legalitas'>('visimisi');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-10">
      {/* Header Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900/60 shadow-md">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            <span>Profil Resmi Madrasah</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            MA Raudlatut Tholibin Pakis Tayu Pati
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Lembaga pendidikan formal tingkat Aliyah yang memadukan khazanah keilmuan tradisi salafiyah dengan kecakapan ilmu pengetahuan teknologi modern dan program kejuruan terapan.
          </p>
        </div>
      </div>

      {/* Profile Section Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-stone-200">
        {[
          { id: 'visimisi', label: 'Visi & Misi' },
          { id: 'tujuan', label: 'Tujuan Madrasah' },
          { id: 'sambutan', label: 'Sambutan Kepala' },
          { id: 'sejarah', label: 'Sejarah Singkat' },
          { id: 'identitas', label: 'Identitas & Statistik' },
          { id: 'struktur', label: 'Struktur Organisasi' },
          { id: 'legalitas', label: 'Legalitas & Akreditasi' },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Visi & Misi */}
      {activeTab === 'visimisi' && (
        <div className="space-y-8 animate-fade-in">
          {/* Visi Card */}
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200/90 shadow-xs space-y-4">
            <div className="text-xs uppercase tracking-wider font-semibold text-emerald-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>Visi MA Raudlatut Tholibin</span>
            </div>
            <blockquote className="text-xl sm:text-2xl font-serif font-bold text-stone-900 leading-snug">
              "{db.profile.vision}"
            </blockquote>
            <p className="text-xs text-stone-500">
              Disahkan melalui pedoman kurikulum madrasah dan tertera pada brosur resmi terbaru.
            </p>
          </div>

          {/* Misi Card */}
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200/90 shadow-xs space-y-6">
            <div className="text-xs uppercase tracking-wider font-semibold text-emerald-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>5 Misi Utama Madrasah</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {db.profile.missions.map((misi, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-xl bg-stone-50 border border-stone-200/70 space-y-2"
                >
                  <div className="text-xs font-bold font-mono text-amber-700">
                    MISI #{idx + 1}
                  </div>
                  <p className="text-sm text-stone-800 font-medium leading-relaxed">
                    {misi}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Tujuan Madrasah */}
      {activeTab === 'tujuan' && (
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200/90 shadow-xs space-y-6 animate-fade-in">
          <div className="text-xs uppercase tracking-wider font-semibold text-emerald-800">
            Tujuan Institusi Pendidikan
          </div>
          <h2 className="text-2xl font-serif font-bold text-stone-900">
            Sasaran Strategis Lulusan MA Raudlatut Tholibin
          </h2>

          <div className="space-y-4">
            {db.profile.goals.map((goal, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-stone-50 border border-stone-200/70">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <p className="text-sm text-stone-800 leading-relaxed">{goal}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Sambutan Kepala Madrasah */}
      {activeTab === 'sambutan' && (
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200/90 shadow-xs space-y-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-200 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-emerald-950 text-amber-300 font-serif font-bold text-xl flex items-center justify-center shrink-0">
                MA
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl text-stone-900">
                  {db.profile.headmasterName}
                </h3>
                <p className="text-xs text-stone-500">
                  {db.profile.headmasterTitle}
                </p>
              </div>
            </div>

            {isAuthenticated && onOpenEdit && (
              <button
                onClick={onOpenEdit}
                className="px-4 py-2 bg-emerald-100 text-emerald-900 rounded-lg text-xs font-semibold hover:bg-emerald-200 flex items-center gap-1.5"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Edit Teks Sambutan di CMS</span>
              </button>
            )}
          </div>

          <div className="prose prose-stone max-w-none text-stone-700 leading-relaxed whitespace-pre-line text-sm sm:text-base">
            {db.profile.headmasterSpeech}
          </div>
        </div>
      )}

      {/* Tab 4: Sejarah Madrasah */}
      {activeTab === 'sejarah' && (
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200/90 shadow-xs space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider font-semibold text-emerald-800">
                Dokumen Resmi Madrasah
              </div>
              <h2 className="text-2xl font-serif font-bold text-stone-900 mt-1">
                Sejarah Singkat & Kilas Balik Pendirian
              </h2>
            </div>
            {isAuthenticated && onOpenEdit && (
              <button
                onClick={onOpenEdit}
                className="px-3.5 py-1.5 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-lg text-xs font-semibold hover:bg-emerald-100 flex items-center gap-1.5"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Edit Sejarah di CMS</span>
              </button>
            )}
          </div>

          <div className="prose prose-stone max-w-none text-stone-700 leading-relaxed whitespace-pre-line text-sm sm:text-base">
            {db.profile.historyText}
          </div>

          <div className="p-4 bg-emerald-50/70 rounded-xl border border-emerald-200/80 text-xs text-emerald-950 leading-relaxed">
            <strong>Catatan Kuratorial:</strong> Seluruh kronik sejarah ini disusun berdasarkan dokumen resmi madrasah dan arsip website lama tanpa mengarang data yang belum terverifikasi. Admin berwenang memperbarui isi sejarah madrasah sewaktu-waktu melalui Dashboard CMS.
          </div>
        </div>
      )}

      {/* Tab 5: Identitas & Statistik */}
      {activeTab === 'identitas' && (
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200/90 shadow-xs space-y-6 animate-fade-in">
          <div className="text-xs uppercase tracking-wider font-semibold text-emerald-800">
            Data Legalitas & Statistik
          </div>
          <h2 className="text-2xl font-serif font-bold text-stone-900">
            Identitas Resmi MA Raudlatut Tholibin
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-stone-500">Nama Resmi:</span>
              <div className="font-bold text-stone-900 mt-1 text-sm">{db.profile.name}</div>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-stone-500">Nomor Statistik Madrasah (NSM):</span>
              <div className="font-bold font-mono text-emerald-900 mt-1 text-sm">{db.profile.nsm}</div>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-stone-500">NPSN:</span>
              <div className="font-bold font-mono text-emerald-900 mt-1 text-sm">{db.profile.npsn}</div>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-stone-500">Peringkat Akreditasi:</span>
              <div className="font-bold text-amber-700 mt-1 text-sm">{db.profile.accreditation}</div>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-stone-500">Status Madrasah:</span>
              <div className="font-bold text-stone-900 mt-1 text-sm">Swasta (LP Ma'arif NU / Kemenag)</div>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200">
              <span className="text-stone-500">Telepon / WhatsApp:</span>
              <div className="font-bold text-stone-900 mt-1 text-sm">{db.profile.phone} / {db.profile.whatsapp}</div>
            </div>

            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 sm:col-span-2 lg:col-span-3">
              <span className="text-stone-500">Alamat Lengkap:</span>
              <div className="font-medium text-stone-900 mt-1 text-sm">
                {db.profile.address}, {db.profile.subdistrict}, {db.profile.district}, {db.profile.province} {db.profile.postalCode}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Struktur Organisasi */}
      {activeTab === 'struktur' && (
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200/90 shadow-xs space-y-6 animate-fade-in">
          <div className="text-xs uppercase tracking-wider font-semibold text-emerald-800">
            Tata Kelola Lembaga
          </div>
          <h2 className="text-2xl font-serif font-bold text-stone-900">
            Struktur Organisasi MA Raudlatut Tholibin
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="p-5 rounded-xl bg-emerald-950 text-white space-y-1">
              <span className="text-amber-400 font-semibold uppercase text-[11px]">Pimpinan Yayasan</span>
              <div className="font-serif font-bold text-base">KH. Ahmad Asrori</div>
              <div className="text-emerald-200/80">Ketua Yayasan Pendidikan</div>
            </div>

            <div className="p-5 rounded-xl bg-emerald-900 text-white space-y-1">
              <span className="text-amber-400 font-semibold uppercase text-[11px]">Kepala Madrasah</span>
              <div className="font-serif font-bold text-base">{db.profile.headmasterName}</div>
              <div className="text-emerald-200/80">Penanggung Jawab Operasional</div>
            </div>

            <div className="p-5 rounded-xl bg-stone-100 text-stone-800 space-y-1 border border-stone-200">
              <span className="text-emerald-800 font-semibold uppercase text-[11px]">Komite Madrasah</span>
              <div className="font-serif font-bold text-base">H. Masrukin</div>
              <div className="text-stone-500">Perwakilan Orang Tua & Tokoh</div>
            </div>
          </div>

          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-600 flex items-center justify-between">
            <span>Ingin melihat susunan lengkap Dewan Asatidz dan Tenaga Kependidikan?</span>
            <button
              onClick={() => onNavigate('gtk')}
              className="text-emerald-800 font-bold hover:underline"
            >
              Lihat Direktori GTK →
            </button>
          </div>
        </div>
      )}

      {/* Tab 7: Legalitas & Akreditasi */}
      {activeTab === 'legalitas' && (
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-stone-200/90 shadow-xs space-y-6 animate-fade-in">
          <div className="text-xs uppercase tracking-wider font-semibold text-emerald-800">
            Sertifikasi & Kredensial
          </div>
          <h2 className="text-2xl font-serif font-bold text-stone-900">
            Status Legalitas & Akreditasi {db.profile.accreditation}
          </h2>

          <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
            <p>
              MA Raudlatut Tholibin Pakis Tayu beroperasi secara legal berdasarkan izin operasional resmi Kementerian Agama Republik Indonesia serta terdaftar dalam Pangkalan Data Pendidikan Islam (EMIS Kemenag) dan Kemendikbudristek (Dapodik/VervalSP).
            </p>
            <p>
              Pada penilaian akreditasi Badan Akreditasi Nasional Pendidikan Anak Usia Dini, Pendidikan Dasar, dan Pendidikan Menengah (BAN-PDM), MA Raudlatut Tholibin meraih predikat <strong>Akreditasi {db.profile.accreditation}</strong> yang membuktikan terpenuhinya standar mutu sarana prasarana, kurikulum, kualifikasi pendidik, dan capaian lulusan santri.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
