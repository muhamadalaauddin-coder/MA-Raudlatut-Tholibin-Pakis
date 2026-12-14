import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  X, BookOpen, CheckCircle, ExternalLink, Sparkles, 
  User, Phone, School, Home, Send, AlertCircle, FileText 
} from 'lucide-react';

interface PMBMModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PMBMModal: React.FC<PMBMModalProps> = ({ isOpen, onClose }) => {
  const { db, submitPMBM } = useMadrasah();
  const [formData, setFormData] = useState({
    fullName: '',
    nik: '',
    nisn: '',
    birthPlace: 'Pati',
    birthDate: '2010-01-01',
    gender: 'Laki-laki' as 'Laki-laki' | 'Perempuan',
    previousSchool: '',
    parentName: '',
    parentPhone: '',
    chosenProgram: 'MIPA + Keterampilan Menjahit & Vokasi',
    boardingOption: 'PP Nurul Falah' as 'PP Nurul Falah' | 'Non-Asrama / Laju',
    notes: ''
  });

  const [loading, setLoading] = useState(false);
  const [submittedRegNum, setSubmittedRegNum] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await submitPMBM(formData);
      if (result.success && result.registrationNumber) {
        setSubmittedRegNum(result.registrationNumber);
      } else {
        setError(result.error || 'Gagal mengirim formulir');
      }
    } catch (err: any) {
      setError('Terjadi kendala dalam pengiriman formulir.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/75 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        
        {/* Top Header */}
        <div className="bg-emerald-950 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-emerald-300 hover:text-white p-1.5 rounded-lg hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-400 text-emerald-950 flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
                PMBM Tahun Pelajaran {db.pmbm.academicYear}
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
                Formulir Pendaftaran Calon Santri
              </h2>
            </div>
          </div>
        </div>

        {/* External PMBM Link Bar */}
        {db.pmbm.externalRegistrationUrl && (
          <div className="bg-amber-50 px-6 py-2.5 border-b border-amber-200 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
            <span>Tersedia portal PMBM terintegrasi khusus madrasah:</span>
            <a
              href={db.pmbm.externalRegistrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:underline"
            >
              <span>Buka Portal PMBM Eksternal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {submittedRegNum ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-emerald-950">
                Pendaftaran Berhasil Diterima!
              </h3>
              <p className="text-sm text-stone-600 max-w-md mx-auto">
                Alhamdulillah, formulir pendaftaran santri baru MA Raudlatut Tholibin telah tersimpan dalam database madrasah.
              </p>
              
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 max-w-sm mx-auto">
                <div className="text-xs text-emerald-800 font-medium">Nomor Registrasi Anda:</div>
                <div className="text-2xl font-mono font-bold text-emerald-950 tracking-wide mt-1">
                  {submittedRegNum}
                </div>
                <div className="text-[11px] text-emerald-700 mt-1">
                  Mohon catat atau simpan nomor pendaftaran ini untuk verifikasi berkas.
                </div>
              </div>

              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={() => {
                    setSubmittedRegNum(null);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800"
                >
                  Selesai & Tutup
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 text-xs bg-rose-50 border border-rose-200 text-rose-800 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Nama Lengkap Calon Santri *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                    placeholder="Contoh: Muhammad Zaki Mubarok"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Nomor Induk Kependudukan (NIK)
                  </label>
                  <input
                    type="text"
                    value={formData.nik}
                    onChange={(e) => setFormData({ ...formData, nik: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                    placeholder="16 digit NIK KK"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    NISN (Nomor Induk Siswa Nasional)
                  </label>
                  <input
                    type="text"
                    value={formData.nisn}
                    onChange={(e) => setFormData({ ...formData, nisn: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                    placeholder="10 digit NISN"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Jenis Kelamin *
                  </label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                  >
                    <option value="Laki-laki">Laki-laki (Putra)</option>
                    <option value="Perempuan">Perempuan (Putri)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Asal Sekolah (SMP / MTs) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.previousSchool}
                    onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                    placeholder="Contoh: MTs Salafiyah Tayu"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Nama Orang Tua / Wali *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                    placeholder="Nama bapak / ibu"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    No. WhatsApp / HP Wali *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentPhone}
                    onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                    placeholder="081234567890"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Pilihan Peminatan & Program Keterampilan *
                  </label>
                  <select
                    value={formData.chosenProgram}
                    onChange={(e) => setFormData({ ...formData, chosenProgram: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                  >
                    <option value="MIPA + Keterampilan Menjahit & Vokasi">MIPA + Keterampilan Menjahit & Tata Busana</option>
                    <option value="MIPA + Program Literasi Digital & Komputer">MIPA + Program Literasi Digital & Komputer</option>
                    <option value="IPS + Keterampilan Menjahit">IPS + Keterampilan Menjahit</option>
                    <option value="Keagamaan + Penguatan Kitab Salaf & Aswaja">Keagamaan + Penguatan Kitab Salaf & Aswaja</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Pilihan Akomodasi / Asrama *
                  </label>
                  <select
                    value={formData.boardingOption}
                    onChange={(e) => setFormData({ ...formData, boardingOption: e.target.value as any })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                  >
                    <option value="PP Nurul Falah">Mondok di Asrama (Pondok Pesantren Nurul Falah Pakis Tayu)</option>
                    <option value="Non-Asrama / Laju">Non-Asrama (Laju Pulang Pergi)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Catatan / Riwayat Prestasi / Beasiswa
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                    placeholder="Contoh: Juara 2 MTQ tingkat kecamatan / Tahfidz Juz 30 / Berminat jalur prestasi"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 border border-stone-200 rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 text-xs font-semibold text-emerald-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{loading ? 'Mengirim Data...' : 'Kirim Pendaftaran'}</span>
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
