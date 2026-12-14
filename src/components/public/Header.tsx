import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  Menu, X, ExternalLink, ShieldCheck, UserCheck, 
  ChevronDown, Phone, Mail, Award, BookOpen, Layers
} from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onOpenLogin: () => void;
  onOpenPMBM: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenLogin,
  onOpenPMBM
}) => {
  const { db, isAuthenticated, currentUser, logout } = useMadrasah();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'profil', label: 'Profil' },
    { id: 'akademik', label: 'Akademik' },
    { id: 'program', label: 'Program' },
    { id: 'fasilitas', label: 'Fasilitas' },
    { id: 'prestasi', label: 'Prestasi' },
    { id: 'berita', label: 'Berita' },
    { id: 'galeri', label: 'Galeri' },
    { id: 'pmbm', label: 'PMBM' },
    { id: 'gtk', label: 'GTK' },
    { id: 'kontak', label: 'Kontak' },
  ];

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId);
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
      {/* Top Utility Ribbon */}
      <div className="bg-emerald-950 text-emerald-100 text-xs py-1.5 px-4 sm:px-8 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 text-emerald-300">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              {db.profile.accreditation}
            </span>
            <span className="hidden md:inline text-emerald-300/60">·</span>
            <span className="hidden md:flex items-center gap-1 text-emerald-200/90">
              <Phone className="w-3 h-3 text-amber-400" />
              {db.profile.phone}
            </span>
            <span className="hidden lg:inline text-emerald-300/60">·</span>
            <span className="hidden lg:flex items-center gap-1 text-emerald-200/90">
              <Mail className="w-3 h-3 text-amber-400" />
              {db.profile.email}
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto text-[11px] sm:text-xs">
            <a 
              href={db.profile.oldWebsiteUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-emerald-300 hover:text-amber-300 transition-colors"
              title="Akses Arsip Website Lama"
            >
              <span>Arsip: {db.profile.oldWebsiteUrl.replace('https://', '')}</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNavClick('admin')}
                  className={`px-2.5 py-0.5 rounded text-xs font-medium transition-colors flex items-center gap-1 ${
                    currentView === 'admin' 
                      ? 'bg-amber-500 text-emerald-950 font-semibold' 
                      : 'bg-emerald-800 text-emerald-100 hover:bg-emerald-700'
                  }`}
                >
                  <ShieldCheck className="w-3 h-3 text-amber-300" />
                  <span>Dashboard CMS</span>
                </button>
                <button
                  onClick={logout}
                  className="text-emerald-300 hover:text-rose-300 text-xs transition-colors"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="text-emerald-200 hover:text-amber-300 text-xs transition-colors flex items-center gap-1"
                title="Login Pengelola Website"
              >
                <UserCheck className="w-3 h-3 text-amber-400" />
                <span>Login Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-6">
        {/* Brand Zone */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group focus:outline-none shrink-0"
        >
          <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-emerald-50 border border-emerald-100 p-1 flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
            <img
              src={db.profile.logoUrl}
              alt="Logo Resmi MA Raudlatut Tholibin"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain transform group-hover:scale-105 transition-transform"
              onError={(e) => {
                // Graceful fallback to styled emblem
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
          <div>
            <div className="text-base sm:text-lg font-bold font-serif text-emerald-950 leading-tight tracking-tight">
              MA RAUDLATUT THOLIBIN
            </div>
            <div className="text-[11px] sm:text-xs text-stone-500 font-medium tracking-wide">
              Pakis · Tayu · Pati · Jawa Tengah
            </div>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1 text-sm font-medium text-stone-700">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap text-[13px] ${
                  isActive
                    ? 'text-emerald-800 bg-emerald-50/80 font-semibold'
                    : 'text-stone-600 hover:text-emerald-800 hover:bg-stone-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Primary Action Zone */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleNavClick('pmbm')}
            className="px-4 py-2 text-xs font-semibold text-emerald-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-xs hover:shadow transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Pendaftaran PMBM</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            onClick={() => handleNavClick('pmbm')}
            className="px-3 py-1.5 text-xs font-semibold text-emerald-950 bg-amber-400 rounded-lg whitespace-nowrap"
          >
            PMBM
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-stone-600 hover:text-emerald-900 rounded-lg hover:bg-stone-100 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-emerald-900" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-900 font-semibold border-l-2 border-emerald-700'
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="pt-3 mt-3 border-t border-stone-100 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('pmbm')}
              className="w-full py-2.5 text-center text-xs font-semibold text-emerald-950 bg-amber-400 rounded-lg shadow-xs"
            >
              Pendaftaran PMBM Baru
            </button>
            {isAuthenticated ? (
              <button
                onClick={() => handleNavClick('admin')}
                className="w-full py-2 text-center text-xs font-medium text-white bg-emerald-800 rounded-lg"
              >
                Buka Dashboard Admin CMS
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full py-2 text-center text-xs font-medium text-stone-600 border border-stone-200 rounded-lg hover:bg-stone-50"
              >
                Login Pengelola Website
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
