import React from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  MapPin, Phone, Mail, Globe, ExternalLink, 
  ArrowUpRight, Heart, Shield, Sparkles
} from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
  onOpenLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLogin }) => {
  const { db, isAuthenticated } = useMadrasah();

  return (
    <footer className="bg-emerald-950 text-stone-300 border-t border-emerald-900/60 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Slogans Banner */}
        <div className="border-b border-emerald-900/70 pb-12 mb-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-1.5 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Semboyan Resmi Madrasah</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white leading-snug">
              Pelestari Tradisi Salaf, Pengembang Program Keterampilan
            </h3>
            <p className="text-emerald-200/80 text-sm mt-2">
              Mendidik generasi Muslim Ahlus Sunnah Wal Jama'ah yang berakhlak mulia, berilmu amaliah, dan siap mandiri di tengah dinamika masyarakat.
            </p>
          </div>
          <div className="bg-emerald-900/40 border border-emerald-800/60 rounded-xl p-5 backdrop-blur-xs">
            <div className="text-xs uppercase tracking-wider text-amber-300/90 font-medium mb-2">
              Slogan Historis & Identitas Branding:
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-emerald-100">
              {db.profile.slogans.historical.map((slogan, idx) => (
                <span 
                  key={idx}
                  className="bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-800/50 text-emerald-200"
                >
                  {slogan}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Column Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16 text-sm">
          {/* Col 1: Identity & Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
                <img
                  src={db.profile.logoUrl}
                  alt="Logo MA Raudlatut Tholibin"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                  onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
                />
              </div>
              <div>
                <h4 className="font-serif font-bold text-white text-base leading-tight">
                  {db.profile.name}
                </h4>
                <div className="text-xs text-amber-400 font-medium mt-0.5">
                  NSM: {db.profile.nsm} · NPSN: {db.profile.npsn}
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-stone-400">
              Lembaga pendidikan Islam tingkat Aliyah terakreditasi {db.profile.accreditation} di bawah naungan LP Ma'arif NU dan Kementerian Agama Republik Indonesia.
            </p>
            <div className="pt-2 text-xs text-emerald-300/80">
              Status: <span className="text-white font-medium">Swasta Terakreditasi Unggul</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h5 className="font-serif font-semibold text-white text-base mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
              Jelajahi Portal
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => onNavigate('profil')} className="hover:text-amber-300 transition-colors">
                  Profil & Visi Misi
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('akademik')} className="hover:text-amber-300 transition-colors">
                  Akademik & CBT Mandiri
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('program')} className="hover:text-amber-300 transition-colors">
                  Program Keterampilan Menjahit & Salaf
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('fasilitas')} className="hover:text-amber-300 transition-colors">
                  12 Fasilitas Madrasah
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('prestasi')} className="hover:text-amber-300 transition-colors">
                  Torehan Prestasi & TIMO 2026
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gtk')} className="hover:text-amber-300 transition-colors">
                  Dewan Guru & Tenaga Kependidikan
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Layanan & Informasi */}
          <div>
            <h5 className="font-serif font-semibold text-white text-base mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
              Layanan Digital & PMBM
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => onNavigate('pmbm')} className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
                  Pendaftaran PMBM 2026/2027
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('berita')} className="hover:text-amber-300 transition-colors">
                  Warta Kegiatan & Berita Madrasah
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('galeri')} className="hover:text-amber-300 transition-colors">
                  Galeri Foto & Video Dokumentasi
                </button>
              </li>
              <li>
                <a
                  href={db.profile.oldWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-amber-300 transition-colors"
                >
                  <span>Portal Arsip Website Lama</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href={db.settings.pmbmDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-amber-300 transition-colors"
                >
                  <span>Portal Sistem PMBM Terpisah</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Kontak & Alamat */}
          <div>
            <h5 className="font-serif font-semibold text-white text-base mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
              Sekretariat & Kontak
            </h5>
            <div className="space-y-3 text-xs text-stone-300 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{db.profile.address}, {db.profile.subdistrict}, {db.profile.district}, {db.profile.province} {db.profile.postalCode}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{db.profile.phone} / WA: {db.profile.whatsapp}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{db.profile.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-emerald-900/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-400/80">
          <div>
            © {new Date().getFullYear()} {db.profile.name}. Hak Cipta Dilindungi.
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('kontak')}
              className="hover:text-amber-300 transition-colors"
            >
              Hubungi Kami
            </button>
            <span aria-hidden="true">·</span>
            {isAuthenticated ? (
              <button
                onClick={() => onNavigate('admin')}
                className="text-amber-300 hover:text-amber-200 transition-colors font-medium flex items-center gap-1"
              >
                <Shield className="w-3 h-3" />
                <span>Dashboard Pengelola</span>
              </button>
            ) : (
              <button
                onClick={onOpenLogin}
                className="hover:text-amber-300 transition-colors"
              >
                Login Admin CMS
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
