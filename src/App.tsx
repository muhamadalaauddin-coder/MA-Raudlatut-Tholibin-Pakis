import React, { useState } from 'react';
import { MadrasahProvider, useMadrasah } from './context/MadrasahContext';
import { Header } from './components/public/Header';
import { Footer } from './components/public/Footer';
import { HomeView } from './components/views/HomeView';
import { ProfileView } from './components/views/ProfileView';
import { AcademicView } from './components/views/AcademicView';
import { ProgramView } from './components/views/ProgramView';
import { FacilityView } from './components/views/FacilityView';
import { AchievementView } from './components/views/AchievementView';
import { NewsView } from './components/views/NewsView';
import { GalleryView } from './components/views/GalleryView';
import { PMBMView } from './components/views/PMBMView';
import { GTKView } from './components/views/GTKView';
import { ContactView } from './components/views/ContactView';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { LoginModal } from './components/public/LoginModal';
import { PMBMModal } from './components/public/PMBMModal';
import { ShieldCheck, Edit, ExternalLink, Sparkles } from 'lucide-react';

const MainApp: React.FC = () => {
  const { isAuthenticated, currentUser } = useMadrasah();
  const [currentView, setCurrentView] = useState<string>('home');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [pmbmModalOpen, setPmbmModalOpen] = useState(false);

  // If in admin view and authenticated, show full admin dashboard
  if (currentView === 'admin' && isAuthenticated) {
    return <AdminDashboard onBackToPublic={() => setCurrentView('home')} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-stone-800">
      {/* Editor Floating Bar for Authenticated Admin */}
      {isAuthenticated && (
        <div className="bg-emerald-950 text-white px-4 py-2 text-xs flex flex-wrap items-center justify-between border-b border-amber-500/40 sticky top-0 z-50 shadow-md">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span className="font-semibold text-amber-300">Mode Editor CMS Aktif:</span>
            <span className="text-stone-300">Login sebagai <strong>{currentUser?.username || 'admin'}</strong></span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('admin')}
              className="px-3 py-1 bg-amber-400 hover:bg-amber-300 text-emerald-950 rounded-md font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>Buka Dashboard Admin CMS</span>
            </button>
          </div>
        </div>
      )}

      {/* Public Header */}
      <Header
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        onOpenLogin={() => setLoginModalOpen(true)}
        onOpenPMBM={() => setPmbmModalOpen(true)}
      />

      {/* Main Public Content */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={(view) => setCurrentView(view)}
            onOpenPMBM={() => setPmbmModalOpen(true)}
          />
        )}
        {currentView === 'profil' && (
          <ProfileView
            onNavigate={(view) => setCurrentView(view)}
            onOpenEdit={() => setCurrentView('admin')}
          />
        )}
        {currentView === 'akademik' && (
          <AcademicView
            onNavigate={(view) => setCurrentView(view)}
            onOpenPMBM={() => setPmbmModalOpen(true)}
          />
        )}
        {currentView === 'program' && <ProgramView />}
        {currentView === 'fasilitas' && <FacilityView />}
        {currentView === 'prestasi' && <AchievementView />}
        {currentView === 'berita' && <NewsView />}
        {currentView === 'galeri' && <GalleryView />}
        {currentView === 'pmbm' && (
          <PMBMView onOpenModal={() => setPmbmModalOpen(true)} />
        )}
        {currentView === 'gtk' && <GTKView />}
        {currentView === 'kontak' && <ContactView />}
      </main>

      {/* Public Footer */}
      <Footer
        onNavigate={(view) => setCurrentView(view)}
        onOpenLogin={() => setLoginModalOpen(true)}
      />

      {/* Login Modal */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={() => {
          setCurrentView('admin');
        }}
      />

      {/* PMBM Registration Modal */}
      <PMBMModal
        isOpen={pmbmModalOpen}
        onClose={() => setPmbmModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <MadrasahProvider>
      <MainApp />
    </MadrasahProvider>
  );
}
