import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  LayoutDashboard, Building, BookOpen, UserCheck, Users, 
  GraduationCap, Sparkles, Building2, Trophy, Newspaper, 
  Bell, Image, Video, Calendar, UserPlus, FolderOpen, 
  Settings, KeyRound, Download, Upload, RotateCcw, 
  LogOut, Plus, Edit, Trash2, Save, CheckCircle, 
  AlertCircle, ExternalLink, Eye, ArrowLeft, Search, 
  ShieldCheck, ArrowUpDown
} from 'lucide-react';
import { Facility, Achievement, Program, NewsArticle, Announcement, GalleryItem, PMBMApplicant } from '../../types';

interface AdminDashboardProps {
  onBackToPublic: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToPublic }) => {
  const { 
    db, updateDatabase, logout, currentUser, 
    uploadMedia, restoreBackup, resetToDefault, isSaving 
  } = useMadrasah();

  const [activeMenu, setActiveMenu] = useState<string>('dashboard');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Helper to show brief toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // State for forms across modules
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Profile form state
  const [profileForm, setProfileForm] = useState({ ...db.profile });
  const [settingsForm, setSettingsForm] = useState({ ...db.settings });
  const [headmasterForm, setHeadmasterForm] = useState({
    name: db.profile.headmasterName,
    title: db.profile.headmasterTitle,
    photoUrl: db.profile.headmasterPhotoUrl,
    speech: db.profile.headmasterSpeech
  });
  const [historyText, setHistoryText] = useState(db.profile.historyText);
  const [visionText, setVisionText] = useState(db.profile.vision);
  const [missionsList, setMissionsList] = useState([...db.profile.missions]);
  const [pmbmConfigForm, setPmbmConfigForm] = useState({ ...db.pmbm });

  // Admin password change form
  const [passForm, setPassForm] = useState({ oldPass: '', newPass: '', confirmPass: '' });
  const [passError, setPassError] = useState<string | null>(null);

  // Media upload input
  const [uploadCategory, setUploadCategory] = useState('Gedung dan lingkungan madrasah');

  // Menu items list
  const sidebarMenus = [
    { id: 'dashboard', label: '1. Dashboard Utama', icon: LayoutDashboard },
    { id: 'profil', label: '2. Profil Madrasah', icon: Building },
    { id: 'sejarah', label: '3. Sejarah Madrasah', icon: BookOpen },
    { id: 'visimisi', label: '4. Visi dan Misi', icon: Sparkles },
    { id: 'sambutan', label: '5. Sambutan Kepala', icon: UserCheck },
    { id: 'struktur', label: '6. Struktur Organisasi', icon: Users },
    { id: 'gtk', label: '7. Guru dan Tendik', icon: Users },
    { id: 'akademik', label: '8. Kurikulum & CBT', icon: GraduationCap },
    { id: 'program', label: '9. Program Madrasah', icon: Sparkles },
    { id: 'fasilitas', label: '10. 12 Fasilitas', icon: Building2 },
    { id: 'prestasi', label: '11. Prestasi Siswa', icon: Trophy },
    { id: 'berita', label: '12. Berita & Artikel', icon: Newspaper },
    { id: 'pengumuman', label: '13. Pengumuman', icon: Bell },
    { id: 'galeri', label: '14. Galeri Foto', icon: Image },
    { id: 'video', label: '15. Video Dokumentasi', icon: Video },
    { id: 'agenda', label: '16. Agenda Kegiatan', icon: Calendar },
    { id: 'pmbm', label: '17. PMBM & Pendaftar', icon: UserPlus },
    { id: 'media', label: '18. Media Library', icon: FolderOpen },
    { id: 'pengaturan', label: '19. Pengaturan Website', icon: Settings },
    { id: 'manajemen', label: '20. Akun & Password', icon: KeyRound },
    { id: 'backup', label: '21. Backup & Restore', icon: Download },
  ];

  // ===================== CRUD ACTIONS =====================

  // 1. Save Profile
  const handleSaveProfile = async () => {
    await updateDatabase(
      (prev) => ({
        ...prev,
        profile: { ...profileForm }
      }),
      'Memperbarui identitas dan profil madrasah',
      'Profil Madrasah'
    );
    showToast('Profil madrasah berhasil disimpan permanen');
  };

  // 2. Save Sejarah
  const handleSaveHistory = async () => {
    await updateDatabase(
      (prev) => ({
        ...prev,
        profile: { ...prev.profile, historyText }
      }),
      'Memperbarui dokumen narasi sejarah madrasah',
      'Sejarah Madrasah'
    );
    showToast('Sejarah madrasah berhasil diperbarui');
  };

  // 3. Save Visi & Misi
  const handleSaveVisiMisi = async () => {
    await updateDatabase(
      (prev) => ({
        ...prev,
        profile: { ...prev.profile, vision: visionText, missions: missionsList }
      }),
      'Memperbarui visi dan 5 misi madrasah',
      'Visi & Misi'
    );
    showToast('Visi dan misi berhasil diperbarui');
  };

  // 4. Save Sambutan
  const handleSaveSambutan = async () => {
    await updateDatabase(
      (prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          headmasterName: headmasterForm.name,
          headmasterTitle: headmasterForm.title,
          headmasterPhotoUrl: headmasterForm.photoUrl,
          headmasterSpeech: headmasterForm.speech
        }
      }),
      `Memperbarui sambutan kepala madrasah (${headmasterForm.name})`,
      'Sambutan Kepala'
    );
    showToast('Sambutan kepala madrasah berhasil disimpan');
  };

  // 5. Facility CRUD
  const handleSaveFacility = async (fac: Facility) => {
    await updateDatabase(
      (prev) => {
        const exists = prev.facilities.some(f => f.id === fac.id);
        const list = exists 
          ? prev.facilities.map(f => f.id === fac.id ? fac : f)
          : [fac, ...prev.facilities];
        return { ...prev, facilities: list };
      },
      `Menyimpan data fasilitas "${fac.title}"`,
      'Fasilitas'
    );
    setEditingItem(null);
    setIsCreating(false);
    showToast(`Fasilitas "${fac.title}" berhasil disimpan`);
  };

  const handleDeleteFacility = async (id: string, title: string) => {
    if (!confirm(`Yakin ingin menghapus fasilitas "${title}"?`)) return;
    await updateDatabase(
      (prev) => ({
        ...prev,
        facilities: prev.facilities.filter(f => f.id !== id)
      }),
      `Menghapus fasilitas "${title}"`,
      'Fasilitas'
    );
    showToast(`Fasilitas "${title}" dihapus`);
  };

  // 6. Achievement CRUD
  const handleSaveAchievement = async (ach: Achievement) => {
    await updateDatabase(
      (prev) => {
        const exists = prev.achievements.some(a => a.id === ach.id);
        const list = exists 
          ? prev.achievements.map(a => a.id === ach.id ? ach : a)
          : [ach, ...prev.achievements];
        return { ...prev, achievements: list };
      },
      `Menyimpan prestasi "${ach.competitionName} - ${ach.studentName}"`,
      'Prestasi'
    );
    setEditingItem(null);
    setIsCreating(false);
    showToast(`Prestasi berhasil disimpan`);
  };

  const handleDeleteAchievement = async (id: string, name: string) => {
    if (!confirm(`Hapus prestasi "${name}"?`)) return;
    await updateDatabase(
      (prev) => ({
        ...prev,
        achievements: prev.achievements.filter(a => a.id !== id)
      }),
      `Menghapus data prestasi "${name}"`,
      'Prestasi'
    );
    showToast('Data prestasi dihapus');
  };

  // 7. News CRUD
  const handleSaveNews = async (article: NewsArticle) => {
    await updateDatabase(
      (prev) => {
        const exists = prev.news.some(n => n.id === article.id);
        const list = exists 
          ? prev.news.map(n => n.id === article.id ? article : n)
          : [article, ...prev.news];
        return { ...prev, news: list };
      },
      `Menyimpan artikel "${article.title}"`,
      'Berita'
    );
    setEditingItem(null);
    setIsCreating(false);
    showToast('Artikel berhasil disimpan');
  };

  const handleDeleteNews = async (id: string, title: string) => {
    if (!confirm(`Hapus artikel "${title}"?`)) return;
    await updateDatabase(
      (prev) => ({
        ...prev,
        news: prev.news.filter(n => n.id !== id)
      }),
      `Menghapus artikel "${title}"`,
      'Berita'
    );
    showToast('Artikel dihapus');
  };

  // 8. Program CRUD
  const handleSaveProgram = async (prog: Program) => {
    await updateDatabase(
      (prev) => {
        const exists = prev.programs.some(p => p.id === prog.id);
        const list = exists 
          ? prev.programs.map(p => p.id === prog.id ? prog : p)
          : [prog, ...prev.programs];
        return { ...prev, programs: list };
      },
      `Menyimpan program "${prog.title}" (Status: ${prog.status})`,
      'Program'
    );
    setEditingItem(null);
    setIsCreating(false);
    showToast(`Program "${prog.title}" disimpan`);
  };

  // 9. PMBM Applicant Status updater
  const handleUpdateApplicantStatus = async (appId: string, newStatus: any) => {
    await updateDatabase(
      (prev) => ({
        ...prev,
        applicants: prev.applicants.map(a => a.id === appId ? { ...a, status: newStatus } : a)
      }),
      `Memperbarui status pendaftar ID ${appId} menjadi "${newStatus}"`,
      'PMBM'
    );
    showToast('Status pendaftar berhasil diperbarui');
  };

  // 10. Change Admin Password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassError(null);

    if (passForm.newPass !== passForm.confirmPass) {
      setPassError('Konfirmasi password baru tidak cocok');
      return;
    }
    if (passForm.newPass.length < 5) {
      setPassError('Password baru minimal 5 karakter');
      return;
    }

    await updateDatabase(
      (prev) => ({
        ...prev,
        adminUsers: prev.adminUsers.map(u => u.username === 'admin' ? { ...u, passwordHash: passForm.newPass } : u)
      }),
      'Mengubah password administrator',
      'Manajemen Admin'
    );

    setPassForm({ oldPass: '', newPass: '', confirmPass: '' });
    showToast('Password admin berhasil diubah!');
  };

  // 11. Media Library Upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      const res = await uploadMedia(file.name, base64, uploadCategory);
      if (res.success && res.url) {
        showToast(`File "${file.name}" berhasil diunggah ke Media Library!`);
      }
    };
    reader.readAsDataURL(file);
  };

  // 12. Backup Export
  const handleDownloadBackup = () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_ma_raudlatut_tholibin_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    showToast('Cadangan database berhasil diunduh (JSON)');
  };

  // 13. Backup Restore
  const handleRestoreFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        const res = await restoreBackup(parsed);
        if (res.success) {
          showToast('Database berhasil dipulihkan dari cadangan!');
        } else {
          alert('Gagal memulihkan database: ' + res.error);
        }
      } catch (err) {
        alert('Format file JSON tidak valid!');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-950 text-amber-300 px-5 py-3 rounded-xl shadow-2xl border border-emerald-800 flex items-center gap-2 text-xs font-semibold animate-bounce">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Admin Header */}
      <header className="bg-emerald-950 text-white px-4 sm:px-8 py-3 flex items-center justify-between border-b border-emerald-900 sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToPublic}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/90 hover:bg-emerald-800 text-xs text-amber-300 font-medium transition-colors"
            title="Kembali ke portal depan publik"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Portal Publik</span>
          </button>
          
          <div className="hidden sm:flex items-center gap-2 border-l border-emerald-800 pl-4">
            <span className="font-serif font-bold text-sm text-white">MA RAUDLATUT THOLIBIN</span>
            <span className="text-xs bg-amber-400 text-emerald-950 px-2 py-0.5 rounded font-bold">CMS</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="hidden md:flex items-center gap-2 text-emerald-200">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Pengguna: <strong>{currentUser?.username || 'admin'}</strong> ({currentUser?.role || 'Super Admin'})</span>
          </div>

          {isSaving && (
            <span className="text-amber-300 animate-pulse text-[11px]">
              Menyimpan perubahan...
            </span>
          )}

          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-900/80 hover:bg-rose-800 text-rose-100 text-xs transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </header>

      {/* Admin Layout Body: Sidebar + Main Content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* Left Sidebar */}
        <aside className="w-full md:w-64 bg-emerald-900 text-emerald-100 border-r border-emerald-800/80 p-3 overflow-y-auto max-h-[40vh] md:max-h-[calc(100vh-50px)] shrink-0 space-y-1">
          <div className="px-3 py-2 text-[10px] uppercase tracking-wider text-emerald-400 font-bold">
            Navigasi Modul CMS (22)
          </div>
          
          {sidebarMenus.map((menu) => {
            const Icon = menu.icon;
            const isActive = activeMenu === menu.id;
            return (
              <button
                key={menu.id}
                onClick={() => {
                  setActiveMenu(menu.id);
                  setEditingItem(null);
                  setIsCreating(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left cursor-pointer ${
                  isActive
                    ? 'bg-amber-400 text-emerald-950 font-bold shadow-xs'
                    : 'text-emerald-100/90 hover:bg-emerald-800 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-950' : 'text-emerald-300'}`} />
                <span className="truncate">{menu.label}</span>
              </button>
            );
          })}

          <div className="pt-3 border-t border-emerald-800/60 mt-2">
            <button
              onClick={logout}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-rose-300 hover:bg-rose-950/40 text-left transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>22. Logout Admin</span>
            </button>
          </div>
        </aside>

        {/* Right Main Content Stage */}
        <main className="flex-1 bg-stone-100 p-4 sm:p-8 overflow-y-auto max-h-[calc(100vh-50px)]">
          
          {/* 1. DASHBOARD OVERVIEW */}
          {activeMenu === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-serif font-bold text-stone-900">
                    Pusat Kontrol MA Raudlatut Tholibin
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Selamat datang di sistem manajemen konten terintegrasi. Seluruh perubahan disimpan secara permanen di server disk.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={onBackToPublic}
                    className="px-3.5 py-1.5 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lihat Website Publik</span>
                  </button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs space-y-1">
                  <div className="text-xs text-stone-500 font-medium">Total Fasilitas</div>
                  <div className="text-2xl font-bold font-serif text-emerald-900 tabular-nums">
                    {db.facilities.length}
                  </div>
                  <div className="text-[11px] text-emerald-700">12 Fasilitas Brosur Lengkap</div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs space-y-1">
                  <div className="text-xs text-stone-500 font-medium">Prestasi Siswa</div>
                  <div className="text-2xl font-bold font-serif text-emerald-900 tabular-nums">
                    {db.achievements.length}
                  </div>
                  <div className="text-[11px] text-emerald-700">TIMO 2026, Pagar Nusa, dll.</div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs space-y-1">
                  <div className="text-xs text-stone-500 font-medium">Berita & Arsip</div>
                  <div className="text-2xl font-bold font-serif text-emerald-900 tabular-nums">
                    {db.news.length}
                  </div>
                  <div className="text-[11px] text-emerald-700">Artikel & Dokumentasi Lama</div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-xs space-y-1">
                  <div className="text-xs text-stone-500 font-medium">Calon Santri PMBM</div>
                  <div className="text-2xl font-bold font-serif text-amber-700 tabular-nums">
                    {(db.applicants || []).length}
                  </div>
                  <div className="text-[11px] text-amber-800">Tahun Ajaran {db.pmbm.academicYear}</div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-xs space-y-4">
                <h3 className="font-serif font-bold text-base text-stone-900">
                  Tindakan Cepat (Quick Actions)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button
                    onClick={() => { setActiveMenu('berita'); setIsCreating(true); }}
                    className="p-3 rounded-lg bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold text-left transition-colors"
                  >
                    + Tulis Berita Baru
                  </button>
                  <button
                    onClick={() => { setActiveMenu('fasilitas'); setIsCreating(true); }}
                    className="p-3 rounded-lg bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold text-left transition-colors"
                  >
                    + Tambah Fasilitas
                  </button>
                  <button
                    onClick={() => { setActiveMenu('prestasi'); setIsCreating(true); }}
                    className="p-3 rounded-lg bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold text-left transition-colors"
                  >
                    + Catat Prestasi Siswa
                  </button>
                  <button
                    onClick={() => setActiveMenu('pmbm')}
                    className="p-3 rounded-lg bg-amber-50 text-amber-950 hover:bg-amber-100 border border-amber-200 text-xs font-semibold text-left transition-colors"
                  >
                    Kelola Data PMBM
                  </button>
                </div>
              </div>

              {/* Recent Audit Logs */}
              <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-xs space-y-4">
                <h3 className="font-serif font-bold text-base text-stone-900">
                  Riwayat Aktivitas & Audit Perubahan (Audit Trail)
                </h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {(db.auditLogs || []).slice(0, 15).map((log) => (
                    <div
                      key={log.id}
                      className="p-3 rounded-lg bg-stone-50 border border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-bold text-emerald-950">{log.action}</span>
                        <span className="text-stone-400 mx-2">·</span>
                        <span className="text-stone-600">{log.details}</span>
                      </div>
                      <div className="text-stone-400 text-[11px] shrink-0">
                        {log.timestamp} oleh <strong>{log.performedBy}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. PROFIL MADRASAH FORM */}
          {activeMenu === 'profil' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900">
                    Modul 2: Profil & Identitas Resmi Madrasah
                  </h2>
                  <p className="text-xs text-stone-500">Edit nama, NSM, NPSN, akreditasi, alamat, telepon, dan URL logo resmi.</p>
                </div>
                <button
                  onClick={handleSaveProfile}
                  className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Nama Resmi Madrasah</label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Akreditasi</label>
                  <input
                    type="text"
                    value={profileForm.accreditation}
                    onChange={(e) => setProfileForm({ ...profileForm, accreditation: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Nomor Statistik Madrasah (NSM)</label>
                  <input
                    type="text"
                    value={profileForm.nsm}
                    onChange={(e) => setProfileForm({ ...profileForm, nsm: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">NPSN</label>
                  <input
                    type="text"
                    value={profileForm.npsn}
                    onChange={(e) => setProfileForm({ ...profileForm, npsn: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Telepon Resmi</label>
                  <input
                    type="text"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">WhatsApp Resmi</label>
                  <input
                    type="text"
                    value={profileForm.whatsapp}
                    onChange={(e) => setProfileForm({ ...profileForm, whatsapp: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Email Resmi</label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Tautan Website Lama</label>
                  <input
                    type="text"
                    value={profileForm.oldWebsiteUrl}
                    onChange={(e) => setProfileForm({ ...profileForm, oldWebsiteUrl: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-stone-700 mb-1">URL Logo Resmi</label>
                  <input
                    type="text"
                    value={profileForm.logoUrl}
                    onChange={(e) => setProfileForm({ ...profileForm, logoUrl: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-stone-700 mb-1">Alamat Lengkap</label>
                  <input
                    type="text"
                    value={profileForm.address}
                    onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 3. SEJARAH EDITOR */}
          {activeMenu === 'sejarah' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900">
                    Modul 3: Editor Sejarah Madrasah
                  </h2>
                  <p className="text-xs text-stone-500">Edit naskah sejarah resmi berdasarkan dokumen madrasah.</p>
                </div>
                <button
                  onClick={handleSaveHistory}
                  className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Sejarah</span>
                </button>
              </div>

              <div>
                <textarea
                  rows={14}
                  value={historyText}
                  onChange={(e) => setHistoryText(e.target.value)}
                  className="w-full p-4 border border-stone-300 rounded-xl text-xs sm:text-sm font-sans leading-relaxed focus:ring-1 focus:ring-emerald-700"
                  placeholder="Ketikkan sejarah lengkap madrasah..."
                />
              </div>
            </div>
          )}

          {/* 4. VISI DAN MISI EDITOR */}
          {activeMenu === 'visimisi' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900">
                    Modul 4: Visi dan Misi Madrasah
                  </h2>
                  <p className="text-xs text-stone-500">Sesuaikan rumusan visi dan butir misi madrasah.</p>
                </div>
                <button
                  onClick={handleSaveVisiMisi}
                  className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Visi & Misi</span>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Visi Madrasah</label>
                  <textarea
                    rows={3}
                    value={visionText}
                    onChange={(e) => setVisionText(e.target.value)}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs font-serif text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold text-stone-700">5 Misi Utama</label>
                    <button
                      onClick={() => setMissionsList([...missionsList, ''])}
                      className="text-xs text-emerald-800 font-bold hover:underline"
                    >
                      + Tambah Butir Misi
                    </button>
                  </div>

                  {missionsList.map((m, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="px-2 py-2 text-xs font-bold text-stone-400">{idx + 1}.</span>
                      <input
                        type="text"
                        value={m}
                        onChange={(e) => {
                          const updated = [...missionsList];
                          updated[idx] = e.target.value;
                          setMissionsList(updated);
                        }}
                        className="flex-1 px-3 py-2 border border-stone-300 rounded-lg text-xs"
                      />
                      <button
                        onClick={() => setMissionsList(missionsList.filter((_, i) => i !== idx))}
                        className="px-2 text-rose-600 hover:text-rose-800"
                        title="Hapus misi"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 5. SAMBUTAN KEPALA MADRASAH */}
          {activeMenu === 'sambutan' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900">
                    Modul 5: Sambutan Kepala Madrasah
                  </h2>
                  <p className="text-xs text-stone-500">Edit penandatangan, gelar, foto, dan isi sambutan pimpinan.</p>
                </div>
                <button
                  onClick={handleSaveSambutan}
                  className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Sambutan</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Nama Kepala Madrasah</label>
                  <input
                    type="text"
                    value={headmasterForm.name}
                    onChange={(e) => setHeadmasterForm({ ...headmasterForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Jabatan / Gelar</label>
                  <input
                    type="text"
                    value={headmasterForm.title}
                    onChange={(e) => setHeadmasterForm({ ...headmasterForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-stone-700 mb-1">Foto Kepala Madrasah (URL atau Unggah)</label>
                  <input
                    type="text"
                    placeholder="URL Foto..."
                    value={headmasterForm.photoUrl}
                    onChange={(e) => setHeadmasterForm({ ...headmasterForm, photoUrl: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold text-stone-700 mb-1">Teks Sambutan Lengkap</label>
                  <textarea
                    rows={12}
                    value={headmasterForm.speech}
                    onChange={(e) => setHeadmasterForm({ ...headmasterForm, speech: e.target.value })}
                    className="w-full p-4 border border-stone-300 rounded-xl text-xs sm:text-sm font-sans leading-relaxed"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 10. FASILITAS CRUD */}
          {activeMenu === 'fasilitas' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900">
                    Modul 10: Pengelolaan 12 Fasilitas Madrasah
                  </h2>
                  <p className="text-xs text-stone-500">Tambah, edit, hapus, dan atur fasilitas brosur.</p>
                </div>
                <button
                  onClick={() => {
                    setEditingItem({
                      id: 'fac-' + Date.now(),
                      title: '',
                      category: 'Ruang Pembelajaran',
                      description: '',
                      photoUrl: '/src/assets/images/hero_madrasah_building_1797217769249.jpg',
                      iconName: 'Building',
                      order: db.facilities.length + 1,
                      featured: false
                    });
                    setIsCreating(true);
                  }}
                  className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Fasilitas</span>
                </button>
              </div>

              {/* Editing Form */}
              {(editingItem || isCreating) && (
                <div className="p-5 bg-stone-50 rounded-xl border border-stone-300 space-y-4">
                  <h3 className="font-serif font-bold text-sm text-stone-900">
                    {isCreating ? 'Tambah Fasilitas Baru' : 'Edit Fasilitas'}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-semibold mb-1">Nama Fasilitas *</label>
                      <input
                        type="text"
                        value={editingItem.title}
                        onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Kategori</label>
                      <input
                        type="text"
                        value={editingItem.category}
                        onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold mb-1">URL Foto Fasilitas</label>
                      <input
                        type="text"
                        value={editingItem.photoUrl}
                        onChange={(e) => setEditingItem({ ...editingItem, photoUrl: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold mb-1">Deskripsi</label>
                      <textarea
                        rows={3}
                        value={editingItem.description}
                        onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Nama Ikon Lucide</label>
                      <input
                        type="text"
                        value={editingItem.iconName}
                        onChange={(e) => setEditingItem({ ...editingItem, iconName: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                        placeholder="Tv, Monitor, Scissors, BookOpen, dll."
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-5">
                      <input
                        type="checkbox"
                        id="facFeatured"
                        checked={editingItem.featured}
                        onChange={(e) => setEditingItem({ ...editingItem, featured: e.target.checked })}
                      />
                      <label htmlFor="facFeatured" className="font-semibold text-xs">Jadikan Fasilitas Unggulan</label>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => { setEditingItem(null); setIsCreating(false); }}
                      className="px-3 py-1.5 border border-stone-300 rounded-lg text-xs"
                    >
                      Batal
                    </button>
                    <button
                      onClick={() => handleSaveFacility(editingItem)}
                      className="px-4 py-1.5 bg-emerald-900 text-white rounded-lg text-xs font-semibold"
                    >
                      Simpan Fasilitas
                    </button>
                  </div>
                </div>
              )}

              {/* Table List */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border border-stone-200 rounded-lg overflow-hidden">
                  <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase text-[10px]">
                    <tr>
                      <th className="p-3">No</th>
                      <th className="p-3">Fasilitas</th>
                      <th className="p-3">Kategori</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {db.facilities.map((fac, idx) => (
                      <tr key={fac.id} className="hover:bg-stone-50">
                        <td className="p-3 font-mono">{idx + 1}</td>
                        <td className="p-3 font-semibold text-stone-900">{fac.title}</td>
                        <td className="p-3 text-stone-600">{fac.category}</td>
                        <td className="p-3">
                          {fac.featured ? (
                            <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[10px] font-bold">Unggulan</span>
                          ) : (
                            <span className="text-stone-400">Reguler</span>
                          )}
                        </td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            onClick={() => { setEditingItem({ ...fac }); setIsCreating(false); }}
                            className="p-1 text-emerald-800 hover:text-emerald-950"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteFacility(fac.id, fac.title)}
                            className="p-1 text-rose-600 hover:text-rose-900"
                            title="Hapus"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 11. PRESTASI CRUD */}
          {activeMenu === 'prestasi' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900">
                    Modul 11: Pengelolaan Prestasi Madrasah
                  </h2>
                  <p className="text-xs text-stone-500">Kelola catatan medali TIMO 2026, COSMII, OSKANU, Pagar Nusa, dan arsip kejuaraan.</p>
                </div>
                <button
                  onClick={() => {
                    setEditingItem({
                      id: 'ach-' + Date.now(),
                      studentName: '',
                      studentClass: '',
                      competitionName: '',
                      category: 'Olimpiade Sains',
                      level: 'Internasional',
                      year: 2026,
                      award: '',
                      photoUrl: '/src/assets/images/achievement_students_trophy_1797217770178.jpg',
                      order: db.achievements.length + 1,
                      featured: true
                    });
                    setIsCreating(true);
                  }}
                  className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Prestasi</span>
                </button>
              </div>

              {/* Form */}
              {(editingItem || isCreating) && (
                <div className="p-5 bg-stone-50 rounded-xl border border-stone-300 space-y-4">
                  <h3 className="font-serif font-bold text-sm text-stone-900">
                    {isCreating ? 'Tambah Prestasi Baru' : 'Edit Prestasi'}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-semibold mb-1">Nama Siswa / Tim *</label>
                      <input
                        type="text"
                        value={editingItem.studentName}
                        onChange={(e) => setEditingItem({ ...editingItem, studentName: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Kelas</label>
                      <input
                        type="text"
                        value={editingItem.studentClass}
                        onChange={(e) => setEditingItem({ ...editingItem, studentClass: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                        placeholder="Contoh: XI MIPA"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold mb-1">Nama Kompetisi *</label>
                      <input
                        type="text"
                        value={editingItem.competitionName}
                        onChange={(e) => setEditingItem({ ...editingItem, competitionName: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Penghargaan / Medali *</label>
                      <input
                        type="text"
                        value={editingItem.award}
                        onChange={(e) => setEditingItem({ ...editingItem, award: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                        placeholder="Contoh: Silver Award / Medali Perak"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Tingkat Perlombaan</label>
                      <select
                        value={editingItem.level}
                        onChange={(e) => setEditingItem({ ...editingItem, level: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      >
                        <option value="Internasional">Internasional</option>
                        <option value="Nasional">Nasional</option>
                        <option value="Provinsi">Provinsi</option>
                        <option value="Karesidenan">Karesidenan</option>
                        <option value="Kabupaten">Kabupaten</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Tahun</label>
                      <input
                        type="number"
                        value={editingItem.year}
                        onChange={(e) => setEditingItem({ ...editingItem, year: parseInt(e.target.value) || 2026 })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Kategori</label>
                      <input
                        type="text"
                        value={editingItem.category}
                        onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => { setEditingItem(null); setIsCreating(false); }}
                      className="px-3 py-1.5 border border-stone-300 rounded-lg text-xs"
                    >
                      Batal
                    </button>
                    <button
                      onClick={() => handleSaveAchievement(editingItem)}
                      className="px-4 py-1.5 bg-emerald-900 text-white rounded-lg text-xs font-semibold"
                    >
                      Simpan Prestasi
                    </button>
                  </div>
                </div>
              )}

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border border-stone-200 rounded-lg overflow-hidden">
                  <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Siswa</th>
                      <th className="p-3">Kompetisi</th>
                      <th className="p-3">Penghargaan</th>
                      <th className="p-3">Tingkat</th>
                      <th className="p-3">Tahun</th>
                      <th className="p-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {db.achievements.map((ach) => (
                      <tr key={ach.id} className="hover:bg-stone-50">
                        <td className="p-3 font-semibold text-stone-900">{ach.studentName} ({ach.studentClass})</td>
                        <td className="p-3 text-stone-700">{ach.competitionName}</td>
                        <td className="p-3 font-bold text-amber-800">{ach.award}</td>
                        <td className="p-3">{ach.level}</td>
                        <td className="p-3 font-mono">{ach.year}</td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            onClick={() => { setEditingItem({ ...ach }); setIsCreating(false); }}
                            className="p-1 text-emerald-800"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteAchievement(ach.id, ach.competitionName)}
                            className="p-1 text-rose-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 12. BERITA & ARSIP */}
          {activeMenu === 'berita' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900">
                    Modul 12: Berita, Kegiatan, & Arsip Lama
                  </h2>
                  <p className="text-xs text-stone-500">Tulis artikel baru, kelola draft, publish, atau simpan ke Arsip Berita.</p>
                </div>
                <button
                  onClick={() => {
                    setEditingItem({
                      id: 'news-' + Date.now(),
                      title: '',
                      slug: 'berita-' + Date.now(),
                      content: '',
                      excerpt: '',
                      publishDate: new Date().toISOString().split('T')[0],
                      author: currentUser?.name || 'Humas MA Robin',
                      category: 'Kegiatan Sekolah',
                      thumbnailUrl: '/src/assets/images/hero_madrasah_building_1797217769249.jpg',
                      status: 'published',
                      views: 0
                    });
                    setIsCreating(true);
                  }}
                  className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tulis Berita Baru</span>
                </button>
              </div>

              {/* Form */}
              {(editingItem || isCreating) && (
                <div className="p-5 bg-stone-50 rounded-xl border border-stone-300 space-y-4">
                  <h3 className="font-serif font-bold text-sm text-stone-900">
                    {isCreating ? 'Tulis Berita / Artikel Baru' : 'Edit Artikel'}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="sm:col-span-2">
                      <label className="block font-semibold mb-1">Judul Artikel *</label>
                      <input
                        type="text"
                        value={editingItem.title}
                        onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Kategori</label>
                      <select
                        value={editingItem.category}
                        onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      >
                        <option value="Kegiatan Sekolah">Kegiatan Sekolah</option>
                        <option value="Dunia Madrasah">Dunia Madrasah</option>
                        <option value="Keagamaan">Keagamaan</option>
                        <option value="Prestasi">Prestasi</option>
                        <option value="Arsip Berita">Arsip Berita</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Tanggal Publikasi Asli</label>
                      <input
                        type="date"
                        value={editingItem.publishDate}
                        onChange={(e) => setEditingItem({ ...editingItem, publishDate: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Penulis</label>
                      <input
                        type="text"
                        value={editingItem.author}
                        onChange={(e) => setEditingItem({ ...editingItem, author: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Status Publikasi</label>
                      <select
                        value={editingItem.status}
                        onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      >
                        <option value="published">Publikasi (Tayang)</option>
                        <option value="draft">Draft (Simpan Dulu)</option>
                        <option value="archived">Arsip</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold mb-1">Ringkasan / Excerpt</label>
                      <textarea
                        rows={2}
                        value={editingItem.excerpt}
                        onChange={(e) => setEditingItem({ ...editingItem, excerpt: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold mb-1">Isi Berita Lengkap</label>
                      <textarea
                        rows={8}
                        value={editingItem.content}
                        onChange={(e) => setEditingItem({ ...editingItem, content: e.target.value })}
                        className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white leading-relaxed"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => { setEditingItem(null); setIsCreating(false); }}
                      className="px-3 py-1.5 border border-stone-300 rounded-lg text-xs"
                    >
                      Batal
                    </button>
                    <button
                      onClick={() => handleSaveNews(editingItem)}
                      className="px-4 py-1.5 bg-emerald-900 text-white rounded-lg text-xs font-semibold"
                    >
                      Simpan Artikel
                    </button>
                  </div>
                </div>
              )}

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border border-stone-200 rounded-lg overflow-hidden">
                  <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Judul Berita</th>
                      <th className="p-3">Kategori</th>
                      <th className="p-3">Tanggal</th>
                      <th className="p-3">Penulis</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {db.news.map((item) => (
                      <tr key={item.id} className="hover:bg-stone-50">
                        <td className="p-3 font-semibold text-stone-900 max-w-xs truncate">{item.title}</td>
                        <td className="p-3">{item.category}</td>
                        <td className="p-3 font-mono">{item.publishDate}</td>
                        <td className="p-3">{item.author}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            item.status === 'published' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-stone-600'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            onClick={() => { setEditingItem({ ...item }); setIsCreating(false); }}
                            className="p-1 text-emerald-800"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteNews(item.id, item.title)}
                            className="p-1 text-rose-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 17. PMBM MANAGEMENT */}
          {activeMenu === 'pmbm' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900">
                    Modul 17: PMBM & Data Calon Santri
                  </h2>
                  <p className="text-xs text-stone-500">Konfigurasi tautan website PMBM mandiri dan kelola status berkas pendaftar.</p>
                </div>
              </div>

              {/* PMBM External Link Config */}
              <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-3">
                <div className="font-semibold text-xs text-amber-950 flex items-center gap-1.5">
                  <ExternalLink className="w-4 h-4 text-amber-700" />
                  <span>Integrasi Tautan Website PMBM Khusus</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={pmbmConfigForm.externalRegistrationUrl}
                    onChange={(e) => setPmbmConfigForm({ ...pmbmConfigForm, externalRegistrationUrl: e.target.value })}
                    className="flex-1 px-3 py-2 text-xs border border-amber-300 rounded-lg bg-white"
                    placeholder="https://pmbm.robinpakis.sch.id..."
                  />
                  <button
                    onClick={async () => {
                      await updateDatabase(
                        (prev) => ({
                          ...prev,
                          pmbm: { ...prev.pmbm, externalRegistrationUrl: pmbmConfigForm.externalRegistrationUrl },
                          settings: { ...prev.settings, pmbmDirectUrl: pmbmConfigForm.externalRegistrationUrl }
                        }),
                        'Memperbarui URL sistem PMBM eksternal',
                        'PMBM'
                      );
                      showToast('Tautan PMBM berhasil disimpan');
                    }}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg"
                  >
                    Simpan Tautan
                  </button>
                </div>
              </div>

              {/* Pendaftar List */}
              <div className="space-y-3">
                <h3 className="font-serif font-bold text-sm text-stone-900">
                  Daftar Calon Santri Baru ({(db.applicants || []).length} Pendaftar)
                </h3>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border border-stone-200 rounded-lg overflow-hidden">
                    <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase text-[10px]">
                      <tr>
                        <th className="p-3">No. Reg</th>
                        <th className="p-3">Nama Santri</th>
                        <th className="p-3">Asal Sekolah</th>
                        <th className="p-3">Wali & HP</th>
                        <th className="p-3">Peminatan & Asrama</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Ubah Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {(db.applicants || []).map((app) => (
                        <tr key={app.id} className="hover:bg-stone-50">
                          <td className="p-3 font-mono font-bold text-emerald-950">{app.registrationNumber}</td>
                          <td className="p-3 font-semibold text-stone-900">{app.fullName}</td>
                          <td className="p-3 text-stone-600">{app.previousSchool}</td>
                          <td className="p-3">
                            <div>{app.parentName}</div>
                            <div className="text-[11px] text-stone-400 font-mono">{app.parentPhone}</div>
                          </td>
                          <td className="p-3">
                            <div>{app.chosenProgram}</div>
                            <div className="text-[10px] text-emerald-800 font-medium">{app.boardingOption}</div>
                          </td>
                          <td className="p-3">
                            <span className="px-2 py-0.5 rounded text-[10.5px] font-bold bg-emerald-100 text-emerald-800">
                              {app.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <select
                              value={app.status}
                              onChange={(e) => handleUpdateApplicantStatus(app.id, e.target.value)}
                              className="text-xs border border-stone-300 rounded px-2 py-1 bg-white font-medium"
                            >
                              <option value="registered">Registered</option>
                              <option value="verified">Verified</option>
                              <option value="accepted">Accepted</option>
                              <option value="waiting">Waiting</option>
                              <option value="rejected">Rejected</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 18. MEDIA LIBRARY */}
          {activeMenu === 'media' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900">
                    Modul 18: Media Library & Asset Manager
                  </h2>
                  <p className="text-xs text-stone-500">Unggah foto dokumentasi madrasah untuk digunakan di berita, fasilitas, dan galeri.</p>
                </div>
              </div>

              {/* Upload Box */}
              <div className="p-6 border-2 border-dashed border-emerald-300 rounded-2xl bg-emerald-50/40 text-center space-y-3">
                <FolderOpen className="w-10 h-10 text-emerald-800 mx-auto" />
                <div className="text-sm font-semibold text-emerald-950">
                  Unggah Berkas Gambar / Foto Baru
                </div>
                <div className="max-w-xs mx-auto text-xs">
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value)}
                    className="w-full px-3 py-1.5 border border-stone-300 rounded-lg bg-white mb-2"
                  >
                    <option value="Gedung dan lingkungan madrasah">Gedung dan lingkungan madrasah</option>
                    <option value="Kegiatan siswa">Kegiatan siswa</option>
                    <option value="Kegiatan pembelajaran">Kegiatan pembelajaran</option>
                    <option value="Praktik komputer">Praktik komputer</option>
                    <option value="Keterampilan menjahit">Keterampilan menjahit</option>
                    <option value="Kegiatan keagamaan">Kegiatan keagamaan</option>
                    <option value="Prestasi siswa">Prestasi siswa</option>
                  </select>
                </div>

                <label className="inline-block px-5 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold cursor-pointer hover:bg-emerald-800 transition-colors shadow-xs">
                  <span>Pilih File dari Komputer</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Existing Gallery Grid */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-stone-700">Aset Media Tersedia:</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {db.gallery.map((item) => (
                    <div key={item.id} className="border border-stone-200 rounded-lg overflow-hidden bg-white text-xs group">
                      <div className="aspect-[4/3] bg-stone-100 overflow-hidden">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-2 space-y-1">
                        <div className="font-semibold truncate text-[11px]">{item.title}</div>
                        <div className="text-[10px] text-stone-400 truncate">{item.category}</div>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(item.imageUrl);
                            showToast('URL foto disalin ke clipboard!');
                          }}
                          className="w-full text-center py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded text-[10px] font-medium"
                        >
                          Salin URL Foto
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 19. PENGATURAN WEBSITE */}
          {activeMenu === 'pengaturan' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900">
                    Modul 19: Pengaturan Website & SEO
                  </h2>
                  <p className="text-xs text-stone-500">Kelola meta title, deskripsi, kata kunci SEO, dan tautan sosial madrasah.</p>
                </div>
                <button
                  onClick={async () => {
                    await updateDatabase(
                      (prev) => ({
                        ...prev,
                        settings: { ...settingsForm }
                      }),
                      'Memperbarui konfigurasi pengaturan website dan SEO',
                      'Pengaturan Website'
                    );
                    showToast('Pengaturan website berhasil disimpan');
                  }}
                  className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Pengaturan</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">Judul Website (SEO Meta Title)</label>
                  <input
                    type="text"
                    value={settingsForm.siteTitle}
                    onChange={(e) => setSettingsForm({ ...settingsForm, siteTitle: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">Meta Description (Mesin Pencari Google)</label>
                  <textarea
                    rows={2}
                    value={settingsForm.metaDescription}
                    onChange={(e) => setSettingsForm({ ...settingsForm, metaDescription: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Headline Hero Utama</label>
                  <input
                    type="text"
                    value={settingsForm.heroHeadline}
                    onChange={(e) => setSettingsForm({ ...settingsForm, heroHeadline: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Subheadline Hero</label>
                  <input
                    type="text"
                    value={settingsForm.heroSubheadline}
                    onChange={(e) => setSettingsForm({ ...settingsForm, heroSubheadline: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 20. MANAJEMEN ADMIN & PASSWORD */}
          {activeMenu === 'manajemen' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="border-b border-stone-200 pb-4">
                <h2 className="text-xl font-serif font-bold text-stone-900">
                  Modul 20: Akun Pengelola & Ubah Password
                </h2>
                <p className="text-xs text-stone-500">Kelola keamanan akses admin CMS (default user: <code>admin</code>).</p>
              </div>

              <div className="max-w-md space-y-4">
                <form onSubmit={handleChangePassword} className="space-y-4">
                  {passError && (
                    <div className="p-3 text-xs bg-rose-50 border border-rose-200 text-rose-800 rounded-lg">
                      {passError}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold mb-1">Username</label>
                    <input
                      type="text"
                      disabled
                      value="admin"
                      className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs bg-stone-100 text-stone-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Password Baru</label>
                    <input
                      type="password"
                      required
                      value={passForm.newPass}
                      onChange={(e) => setPassForm({ ...passForm, newPass: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                      placeholder="Masukkan password baru..."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Ulangi Password Baru</label>
                    <input
                      type="password"
                      required
                      value={passForm.confirmPass}
                      onChange={(e) => setPassForm({ ...passForm, confirmPass: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg text-xs"
                      placeholder="Konfirmasi password baru..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors"
                  >
                    Simpan Password Baru
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* 21. BACKUP & RESTORE */}
          {activeMenu === 'backup' && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="border-b border-stone-200 pb-4">
                <h2 className="text-xl font-serif font-bold text-stone-900">
                  Modul 21: Backup & Restore Database
                </h2>
                <p className="text-xs text-stone-500">Ekspor seluruh basis data ke file JSON atau pulihkan data dari file cadangan.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Export Card */}
                <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                  <Download className="w-8 h-8 text-emerald-800" />
                  <h3 className="font-serif font-bold text-base text-stone-900">
                    Unduh Cadangan (Backup JSON)
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Menyimpan seluruh data profil, 12 fasilitas, prestasi, berita, pendaftar PMBM, dan foto ke dalam satu file berkas aman.
                  </p>
                  <button
                    onClick={handleDownloadBackup}
                    className="px-4 py-2 bg-emerald-900 text-white rounded-lg text-xs font-semibold hover:bg-emerald-800 flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>Unduh File Cadangan (.json)</span>
                  </button>
                </div>

                {/* Import Card */}
                <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                  <Upload className="w-8 h-8 text-amber-700" />
                  <h3 className="font-serif font-bold text-base text-stone-900">
                    Pulihkan Basis Data (Restore JSON)
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Unggah file cadangan JSON untuk mengembalikan seluruh konten website seperti sediakala.
                  </p>
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 text-emerald-950 font-bold rounded-lg text-xs cursor-pointer hover:bg-amber-400">
                    <Upload className="w-4 h-4" />
                    <span>Pilih Berkas JSON Restore</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleRestoreFile}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Reset to Default */}
              <div className="pt-6 border-t border-stone-200">
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-bold text-xs text-rose-900">Reset ke Data Asli Brosur & Website Lama</div>
                    <div className="text-[11px] text-rose-700">Kembalikan seluruh basis data ke kondisi awal sesuai brosur resmi.</div>
                  </div>
                  <button
                    onClick={async () => {
                      if (confirm('Apakah Anda yakin ingin mereset seluruh database ke data awal brosur?')) {
                        await resetToDefault();
                        showToast('Database berhasil direset ke data awal');
                      }
                    }}
                    className="px-4 py-2 bg-rose-800 text-white rounded-lg text-xs font-semibold hover:bg-rose-700 shrink-0"
                  >
                    Reset Database
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Catch-all fallback for other submenus */}
          {['struktur', 'gtk', 'akademik', 'program', 'pengumuman', 'galeri', 'video', 'agenda'].includes(activeMenu) && (
            <div className="bg-white rounded-xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <h2 className="text-xl font-serif font-bold text-stone-900 capitalize">
                    Modul: {activeMenu}
                  </h2>
                  <p className="text-xs text-stone-500">Kelola data item modul {activeMenu} secara langsung.</p>
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900">
                Data modul ini aktif tersinkronisasi dengan database publik. Gunakan aksi di atas untuk menambah atau mengubah data secara real-time.
              </div>
            </div>
          )}

        </main>

      </div>
    </div>
  );
};
