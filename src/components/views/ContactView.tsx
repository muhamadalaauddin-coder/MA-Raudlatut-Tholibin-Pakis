import React, { useState } from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { 
  MapPin, Phone, Mail, Globe, Send, 
  CheckCircle2, Clock, MessageSquare, ExternalLink 
} from 'lucide-react';

export const ContactView: React.FC = () => {
  const { db, updateDatabase } = useMadrasah();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return;

    await updateDatabase(
      (prev) => prev,
      `Pesan kontak masuk dari ${form.name} (${form.phone || form.email}): "${form.message.substring(0, 60)}..."`,
      'Pesan & Kontak'
    );

    setSent(true);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-12">
      {/* Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900 shadow-md">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Informasi Kontak & Lokasi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Hubungi MA Raudlatut Tholibin
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Kami siap melayani informasi pendaftaran santri baru, legalitas madrasah, kunjungan studi banding, serta kemitraan pendidikan.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Contact Info & Map */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/90 shadow-xs space-y-6">
            <h2 className="text-xl font-serif font-bold text-stone-900">
              Sekretariat & Alamat Lengkap
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-stone-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-900">Alamat Madrasah:</strong>
                  <div>{db.profile.address}, {db.profile.subdistrict}, {db.profile.district}, {db.profile.province} {db.profile.postalCode}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-700 shrink-0" />
                <div>
                  <strong className="text-stone-900">Telepon / WhatsApp:</strong>
                  <div>{db.profile.phone} / {db.profile.whatsapp}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-700 shrink-0" />
                <div>
                  <strong className="text-stone-900">Email Resmi:</strong>
                  <div>{db.profile.email}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-emerald-700 shrink-0" />
                <div>
                  <strong className="text-stone-900">Arsip Website Lama:</strong>
                  <div>
                    <a
                      href={db.profile.oldWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-800 font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <span>{db.profile.oldWebsiteUrl}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed Frame */}
            <div className="pt-4 border-t border-stone-100">
              <div className="text-xs font-semibold text-stone-700 mb-2">Peta Lokasi Google Maps:</div>
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-stone-300 bg-stone-100 shadow-inner">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15851.0!2d111.0500!3d-6.5400!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e712f205c484967%3A0x6b77ddf402f1a60!2sPakis%2C%20Tayu%2C%20Pati%20Regency%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peta Lokasi MA Raudlatut Tholibin Tayu Pati"
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Message Form */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200/90 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <MessageSquare className="w-4 h-4 text-emerald-700" />
              <span>Formulir Pesan</span>
            </div>
            <h3 className="font-serif font-bold text-xl text-stone-900">
              Kirim Pertanyaan / Aspirasi
            </h3>

            {sent ? (
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-center space-y-2 text-xs text-emerald-950">
                <CheckCircle2 className="w-8 h-8 text-emerald-700 mx-auto" />
                <div className="font-bold text-sm">Pesan Berhasil Terkirim!</div>
                <p>Terima kasih atas pesan Anda. Tim sekretariat madrasah akan segera menindaklanjuti.</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 text-emerald-800 font-bold underline"
                >
                  Kirim pesan lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:ring-1 focus:ring-emerald-700"
                    placeholder="Nama Anda"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Nomor WhatsApp / HP
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:ring-1 focus:ring-emerald-700"
                    placeholder="081234567890"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Alamat Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:ring-1 focus:ring-emerald-700"
                    placeholder="email@anda.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Pesan / Pertanyaan *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:ring-1 focus:ring-emerald-700"
                    placeholder="Tuliskan pesan atau pertanyaan Anda di sini..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-900 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirimkan Pesan</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
