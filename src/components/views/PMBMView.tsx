import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { PMBMModal } from '../public/PMBMModal';
import { 
  BookOpen, ExternalLink, Calendar, CheckCircle2, 
  HelpCircle, Search, ShieldCheck, Download, Sparkles, Send, UserCheck 
} from 'lucide-react';

interface PMBMViewProps {
  onOpenModal: () => void;
}

export const PMBMView: React.FC<PMBMViewProps> = ({ onOpenModal }) => {
  const { db } = useMadrasah();
  const [modalOpen, setModalOpen] = useState(false);
  const [trackingQuery, setTrackingQuery] = useState('');
  const [trackedApplicant, setTrackedApplicant] = useState<any | null>(null);
  const [trackingSearched, setTrackingSearched] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackingSearched(true);
    if (!trackingQuery.trim()) {
      setTrackedApplicant(null);
      return;
    }

    const clean = trackingQuery.trim().toLowerCase();
    const found = (db.applicants || []).find(
      (app) => app.registrationNumber.toLowerCase() === clean || app.nik === clean || app.nisn === clean || app.fullName.toLowerCase().includes(clean)
    );
    setTrackedApplicant(found || null);
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'registered': return <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-semibold">Menunggu Verifikasi Berkas</span>;
      case 'verified': return <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">Berkas Terverifikasi / Siap Tes</span>;
      case 'accepted': return <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-semibold">Selamat! Anda Diterima</span>;
      case 'waiting': return <span className="bg-stone-100 text-stone-700 px-3 py-1 rounded-full text-xs font-semibold">Daftar Cadangan</span>;
      case 'rejected': return <span className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full text-xs font-semibold">Belum Memenuhi Syarat</span>;
      default: return <span className="bg-stone-100 text-stone-700 px-3 py-1 rounded-full text-xs font-semibold">Terkirim</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-12">
      {/* Top Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900 shadow-md">
        <div className="max-w-3xl space-y-4">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span>Penerimaan Murid Baru Madrasah (PMBM)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Pendaftaran Santri Baru Tahun Pelajaran {db.pmbm.academicYear}
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Bergabunglah bersama keluarga besar MA Raudlatut Tholibin Pakis Tayu Pati. Menjadi generasi berakhlak mulia, unggul dalam sains, dan terampil mandiri di tengah masyarakat.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setModalOpen(true)}
              className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-emerald-950 rounded-lg text-xs font-bold shadow-md transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Isi Formulir Pendaftaran Online</span>
            </button>

            {db.pmbm.externalRegistrationUrl && (
              <a
                href={db.pmbm.externalRegistrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Buka Portal PMBM Eksternal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* 2-Column: Gelombang & Persyaratan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Gelombang Pendaftaran */}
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
              <span>Petunjuk Alur Pendaftaran</span>
            </h4>
            <div className="text-xs text-stone-700 leading-relaxed whitespace-pre-line">
              {db.pmbm.registrationGuide}
            </div>
          </div>
        </div>

        {/* Right: Persyaratan & Tracking Box */}
        <div className="lg:col-span-5 space-y-6">
          {/* Tracking Status Box */}
          <div className="bg-white rounded-2xl p-6 border border-stone-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <UserCheck className="w-4 h-4 text-emerald-700" />
              <span>Cek Status Pendaftaran</span>
            </div>
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Lacak Berkas Calon Santri
            </h3>
            <p className="text-xs text-stone-600">
              Masukkan Nomor Registrasi (contoh: <code>PMBM-2026-001</code>) atau NIK Anda:
            </p>

            <form onSubmit={handleTrack} className="flex gap-2">
              <input
                type="text"
                placeholder="No. Registrasi / NIK"
                value={trackingQuery}
                onChange={(e) => setTrackingQuery(e.target.value)}
                className="flex-1 px-3 py-2 text-xs border border-stone-300 rounded-lg focus:ring-1 focus:ring-emerald-700"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors"
              >
                Cari
              </button>
            </form>

            {/* Tracking Result */}
            {trackingSearched && (
              <div className="pt-2">
                {trackedApplicant ? (
                  <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-950">{trackedApplicant.fullName}</span>
                      {getStatusLabel(trackedApplicant.status)}
                    </div>
                    <div className="text-stone-600">
                      No. Reg: <strong>{trackedApplicant.registrationNumber}</strong> · Asal: {trackedApplicant.previousSchool}
                    </div>
                    <div className="text-stone-600">
                      Peminatan: {trackedApplicant.chosenProgram} ({trackedApplicant.boardingOption})
                    </div>
                    {trackedApplicant.notes && (
                      <div className="text-[11px] text-emerald-800 bg-white p-2 rounded border border-emerald-200">
                        Catatan: {trackedApplicant.notes}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-3 bg-rose-50 text-rose-800 rounded-xl border border-rose-200 text-xs">
                    Data calon santri dengan kata kunci tersebut tidak ditemukan. Pastikan nomor registrasi atau NIK sudah benar.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Persyaratan Card */}
          <div className="bg-white rounded-2xl p-6 border border-stone-200/90 shadow-xs space-y-4">
            <h3 className="font-serif font-bold text-lg text-stone-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-800" />
              <span>Persyaratan Berkas</span>
            </h3>

            <ul className="space-y-2 text-xs text-stone-700">
              {db.pmbm.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-stone-100 text-xs text-stone-500">
              Narahubung Panitia: <strong>{db.pmbm.contactPersonPhone}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Direct Registration Modal */}
      <PMBMModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
};
