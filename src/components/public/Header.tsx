import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  Menu, X, ExternalLink, ShieldCheck, UserCheck, 
  Phone, Mail, BookOpen, Home, Building, GraduationCap, 
  Sparkles, Building2, Trophy, Newspaper, Image, UserPlus, 
  Users, PhoneCall, MessageCircle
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
  onOpenLogin
}) => {
  const { db, isAuthenticated, logout } = useMadrasah();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'profil', label: 'Profil', icon: Building },
    { id: 'akademik', label: 'Akademik', icon: GraduationCap },
    { id: 'program', label: 'Program', icon: Sparkles },
    { id: 'fasilitas', label: 'Fasilitas', icon: Building2 },
    { id: 'prestasi', label: 'Prestasi', icon: Trophy },
    { id: 'berita', label: 'Berita', icon: Newspaper },
    { id: 'galeri', label: 'Galeri', icon: Image },
    { id: 'pmbm', label: 'PMBM', icon: UserPlus },
    { id: 'gtk', label: 'GTK', icon: Users },
    { id: 'kontak', label: 'Kontak', icon: PhoneCall },
  ];

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pmbmUrl = db.pmbm.externalRegistrationUrl || db.settings.pmbmDirectUrl || 'https://ma.robinpakis.sch.id/pmbm';

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-stone-200/90 shadow-sm">
      {/* Top Utility Ribbon - All items visible */}
      <div className="bg-emerald-950 text-emerald-100 text-xs py-1.5 px-4 sm:px-8 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center flex-wrap gap-2.5 sm:gap-4 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 text-emerald-300 font-medium">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              Terakreditasi {db.profile.accreditation}
            </span>
            <span className="text-emerald-300/40">·</span>
            <a 
              href={`tel:${db.profile.phone}`} 
              className="flex items-center gap-1 text-emerald-200 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3 h-3 text-amber-400" />
              <span>{db.profile.phone}</span>
            </a>
            <span className="text-emerald-300/40 hidden sm:inline">·</span>
            <a 
              href={`mailto:${db.profile.email}`} 
              className="hidden sm:flex items-center gap-1 text-emerald-200 hover:text-amber-300 transition-colors"
            >
              <Mail className="w-3 h-3 text-amber-400" />
              <span>{db.profile.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3 text-[11px] sm:text-xs ml-auto">
            <a 
              href={db.profile.oldWebsiteUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-300 hover:text-amber-300 transition-colors font-medium"
              title="Akses Arsip Website Lama"
            >
              <span>Arsip: robinpakis.sch.id</span>
              <ExternalLink className="w-3 h-3 text-amber-400" />
            </a>

            <span className="text-emerald-300/40">·</span>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNavClick('admin')}
                  className={`px-2.5 py-0.5 rounded text-xs font-medium transition-colors flex items-center gap-1 ${
                    currentView === 'admin' 
                      ? 'bg-amber-400 text-emerald-950 font-bold' 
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
                className="text-emerald-200 hover:text-amber-300 text-xs transition-colors flex items-center gap-1 font-medium"
                title="Login Pengelola Website"
              >
                <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Login Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Branding Zone */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group focus:outline-none shrink-0"
        >
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-emerald-50 border border-emerald-200/80 p-1 flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
            <img
              src={db.profile.logoUrl}
              alt="Logo Resmi MA Raudlatut Tholibin"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain transform group-hover:scale-105 transition-transform"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
          <div>
            <div className="text-base sm:text-xl font-bold font-serif text-emerald-950 leading-tight tracking-tight">
              MA RAUDLATUT THOLIBIN
            </div>
            <div className="text-[11px] sm:text-xs text-stone-500 font-medium tracking-wide">
              Pakis · Tayu · Pati · Jawa Tengah | <span className="text-emerald-800 font-semibold">Pelestari Tradisi Salaf</span>
            </div>
          </div>
        </button>

        {/* Action Buttons Zone - Always Displayed */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={pmbmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 sm:px-4 py-2 text-xs font-bold text-emerald-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-xs hover:shadow transition-all whitespace-nowrap flex items-center gap-1.5"
            title="Buka Website Resmi PMBM Online Eksternal"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Pendaftaran PMBM</span>
            <span className="sm:hidden">PMBM Online</span>
            <ExternalLink className="w-3 h-3 text-emerald-900" />
          </a>

          <a
            href={`https://wa.me/${db.profile.whatsapp?.replace(/[^0-9]/g, '') || '628123456789'}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1 px-3 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
            <span>Konsultasi WA</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-stone-600 hover:text-emerald-900 rounded-lg hover:bg-stone-100 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-emerald-900" />}
          </button>
        </div>
      </div>

      {/* FULL FEATURE NAVIGATION BAR - Always displayed and accessible on ALL screens */}
      <div className="bg-stone-50/90 border-t border-stone-200/80 px-2 sm:px-8 py-1.5">
        <div className="max-w-7xl mx-auto flex items-center justify-start md:justify-center overflow-x-auto scrollbar-none gap-1 sm:gap-1.5 text-xs font-medium py-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap text-xs font-semibold transition-all shrink-0 ${
                  isActive
                    ? 'bg-emerald-900 text-amber-300 shadow-xs'
                    : 'text-stone-700 hover:text-emerald-900 hover:bg-stone-200/70'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-stone-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer (Expandable Full List & Quick Actions) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-1 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2 px-2">
            Seluruh Fitur Website Madrasah
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-emerald-900 text-amber-300'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-stone-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-3 mt-3 border-t border-stone-200 flex flex-col gap-2">
            <a
              href={pmbmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 text-center text-xs font-bold text-emerald-950 bg-amber-400 rounded-lg shadow-xs flex items-center justify-center gap-1.5"
            >
              <span>Pendaftaran PMBM (Portal Eksternal)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            {isAuthenticated ? (
              <button
                onClick={() => handleNavClick('admin')}
                className="w-full py-2 text-center text-xs font-semibold text-white bg-emerald-800 rounded-lg"
              >
                Buka Dashboard Admin CMS
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full py-2 text-center text-xs font-medium text-stone-700 border border-stone-300 rounded-lg hover:bg-stone-50"
              >
                Login Admin CMS
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
