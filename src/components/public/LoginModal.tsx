import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { X, Lock, User, ShieldCheck, AlertCircle, Sparkles } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { login } = useMadrasah();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('marobin2026');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await login(username, password);
      if (result.success) {
        onSuccess();
        onClose();
      } else {
        setError(result.error || 'Autentikasi gagal. Silakan periksa kembali!');
      }
    } catch (err: any) {
      setError('Terjadi kendala pada sistem autentikasi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/70 backdrop-blur-xs">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-emerald-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-emerald-300 hover:text-white p-1 rounded-lg hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-800 border border-emerald-700 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Login Admin CMS</h3>
              <p className="text-xs text-emerald-200/90">Portal Pengelolaan Konten MA Raudlatut Tholibin</p>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 text-xs bg-rose-50 border border-rose-200 text-rose-800 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
              Username Admin
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                placeholder="Masukkan username (contoh: admin)"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-none"
                placeholder="Masukkan password"
              />
            </div>
          </div>

          {/* Preset hint box */}
          <div className="p-3 bg-amber-50/80 border border-amber-200/70 rounded-lg text-[11px] text-amber-900 leading-relaxed">
            <div className="font-semibold flex items-center gap-1 text-amber-950 mb-0.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Kredensial Akses Editor:</span>
            </div>
            Username: <code className="bg-amber-100/80 px-1 rounded font-mono font-bold">admin</code> · Password: <code className="bg-amber-100/80 px-1 rounded font-mono font-bold">marobin2026</code>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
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
              className="px-5 py-2 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-700 rounded-lg shadow-xs transition-colors flex items-center gap-2"
            >
              {loading ? 'Memverifikasi...' : 'Masuk Dashboard'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
