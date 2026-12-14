import React from 'react';
import { useMadrasah } from '../../context/MadrasahContext';
import { Users, GraduationCap, Award, Mail, BookOpen } from 'lucide-react';

export const GTKView: React.FC = () => {
  const { db } = useMadrasah();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16 space-y-10">
      {/* Banner */}
      <div className="bg-emerald-950 text-white rounded-2xl p-8 sm:p-12 border border-emerald-900 shadow-md">
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>Pendidik & Tenaga Kependidikan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Dewan Asatidz & Tenaga Kependidikan (GTK)
          </h1>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed font-light">
            Didukung oleh para pendidik berkompeten, berdedikasi tinggi, berijazah linier, serta mengamalkan adab ketawadhuan pesantren salafiyah.
          </p>
        </div>
      </div>

      {/* GTK Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {db.teachers.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-white rounded-2xl border border-stone-200/90 shadow-xs hover:shadow-md transition-all p-6 flex flex-col items-center text-center space-y-4"
          >
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full border-2 border-emerald-700 bg-emerald-900 overflow-hidden flex items-center justify-center text-amber-300 font-serif font-bold text-xl shadow-xs">
              {teacher.photoUrl ? (
                <img
                  src={teacher.photoUrl}
                  alt={teacher.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{teacher.name.split(' ').slice(0, 2).map(n => n[0]).join('')}</span>
              )}
            </div>

            {/* Info */}
            <div className="space-y-1 w-full">
              <h3 className="font-serif font-bold text-base text-stone-900 leading-snug">
                {teacher.name}
              </h3>
              <div className="text-xs font-semibold text-emerald-800">
                {teacher.role}
              </div>
              {teacher.subject && (
                <div className="text-[11px] text-stone-500">
                  {teacher.subject}
                </div>
              )}
            </div>

            {/* Education Badge */}
            <div className="pt-2 border-t border-stone-100 w-full text-[11px] text-stone-600 flex items-center justify-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span>{teacher.education}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
