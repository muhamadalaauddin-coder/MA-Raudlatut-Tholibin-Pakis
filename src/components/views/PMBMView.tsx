import React from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  BookOpen, ExternalLink, Calendar, CheckCircle2, 
  ShieldCheck, Sparkles, Phone, ArrowUpRight, Copy, Check 
} from 'lucide-react';

export const PMBMView: React.FC = () => {
  const { db } = useMadrasah();
  const [copied, setCopied] = React.useState(false);

  const pmbmUrl = db.pmbm.externalRegistrationUrl || db.settings.pmbmDirectUrl || 'https://ma.robinpakis.sch.id/pmbm';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(pmbmUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-12">
      {/* Top Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-emerald-800/30 blur-3xl pointer-events-none"></div>

        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span>Penerimaan Murid Baru Madrasah (PMBM) Terpadu</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Pendaftaran Santri Baru Tahun Pelajaran {db.pmbm.academicYear}
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Seluruh rangkaian pendaftaran, seleksi berkas, dan pemilihan program keahlian MA Raudlatut Tholibin Pakis Tayu dilayani secara terpusat melalui sistem PMBM online resmi madrasah.
          </p>

          {/* Primary Action to External PMBM */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <a
              href={pmbmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-emerald-950 rounded-xl text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl transition-all flex items-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5"
            >
              <BookOpen className="w-4 h-4" />
              <span>Buka Website Resmi PMBM Online</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={handleCopyLink}
              className="px-4 py-3.5 bg-emerald-900/90 hover:bg-emerald-800 border border-emerald-700 text-emerald-200 rounded-xl text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer"
              title="Salin Tautan Website PMBM"
            >
              {copied ? <Check className="w-4 h-4 text-amber-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Tautan Disalin!' : 'Salin Tautan PMBM'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* External Portal Callout Banner */}
      <div className="p-5 sm:p-6 bg-amber-50/90 border border-amber-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <div className="text-xs font-bold text-amber-950 uppercase tracking-wide">
              Sistem Pendaftaran Mandiri Eksternal
            </div>
            <div className="text-xs text-amber-900 mt-0.5">
              Alamat Resmi: <span className="font-mono font-semibold text-emerald-950 underline">{pmbmUrl}</span>
            </div>
          </div>
        </div>

        <a
          href={pmbmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors flex items-center gap-1.5 shrink-0"
        >
          <span>Akses Portal Sekarang</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* 2-Column: Gelombang & Persyaratan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Gelombang Pendaftaran & Alur */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-xs uppercase tracking-wider font-semibold text-emerald-800">
              Jadwal & Periode Seleksi
            </span>
            <h2 className="text-2xl font-serif font-bold text-stone-900 mt-1">
              Gelombang Pendaftaran Santri Baru
            </h2>
          </div>

          <div className="space-y-4">
            {db.pmbm.waves.map((wave, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-stone-200/90 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif font-bold text-lg text-emerald-950">
                    {wave.name}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                    {idx === 0 ? 'Sedang Dibuka' : 'Gelombang Lanjutan'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-600 pt-1">
                  <div>
                    <span className="font-semibold text-stone-700">Waktu Pendaftaran:</span>
                    <div>{wave.period}</div>
                  </div>
                  <div>
                    <span className="font-semibold text-stone-700">Jadwal Tes Seleksi:</span>
                    <div>{wave.testDate}</div>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="font-semibold text-stone-700">Pengumuman Kelulusan:</span>
                    <div>{wave.announcementDate}</div>
                  </div>
                </div>

                <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-200/70 text-xs text-amber-950">
                  <strong>Keuntungan:</strong> {wave.benefits}
                </div>
              </div>
            ))}
          </div>

          {/* Guide narrative */}
          <div className="bg-stone-50 rounded-2xl p-6 border border-stone-200/80 space-y-3">
            <h4 className="font-serif font-bold text-base text-stone-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>Petunjuk Alur Pendaftaran di Website PMBM</span>
            </h4>
            <div className="text-xs text-stone-700 leading-relaxed whitespace-pre-line">
              {db.pmbm.registrationGuide}
            </div>
          </div>
        </div>

        {/* Right: Persyaratan & Kontak */}
        <div className="lg:col-span-5 space-y-6">
          {/* Persyaratan Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200/90 shadow-xs space-y-4">
            <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-800" />
              <span>Persyaratan Berkas Pendaftaran</span>
            </h3>

            <p className="text-xs text-stone-600">
              Calon peserta didik menyiapkan berkas fisik atau pindaian (scan) untuk diunggah pada portal PMBM eksternal:
            </p>

            <ul className="space-y-2.5 text-xs text-stone-700">
              {db.pmbm.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-stone-100 space-y-3">
              <a
                href={pmbmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                <span>Daftar di Portal PMBM Eksternal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="text-[11px] text-stone-500 text-center flex items-center justify-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-700" />
                <span>Narahubung Panitia: <strong>{db.pmbm.contactPersonPhone}</strong></span>
              </div>
            </div>
          </div>

          {/* Asrama PP Nurul Falah Box */}
          <div className="bg-emerald-950 text-white rounded-2xl p-6 border border-emerald-900 space-y-3">
            <div className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
              Opsi Mondok / Asrama
            </div>
            <h4 className="font-serif font-bold text-base text-white">
              Pondok Pesantren Nurul Falah Pakis Tayu
            </h4>
            <p className="text-xs text-emerald-200/90 leading-relaxed">
              Santri putra dan putri dapat memilih opsi bertempat tinggal di asrama pondok pesantren mitra madrasah dengan bimbingan akhlak 24 jam dan kajian kitab salaf intensif.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
