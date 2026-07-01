import { FOUNDER_PROFILE } from '../data';
import { Award, Briefcase, GraduationCap, CheckCircle, ShieldCheck } from 'lucide-react';

export default function FacultySection() {
  const f = FOUNDER_PROFILE;

  return (
    <section id="faculty-section" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-[#0F52BA] font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            Meet the Architect of Your Success
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            Elite Leadership & Academic Vision
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            At Ravi Chandra CA Academy, we do not outsource your core learning. You are guided directly by industry professionals who have cleared the exams themselves.
          </p>
        </div>

        {/* Founder Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Photo Frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-[32px] overflow-hidden shadow-2xl border-4 border-white bg-[#0A1D37]">
              <img
                src={f.imageUrl}
                alt={f.name}
                className="w-full object-cover aspect-square sm:aspect-[4/5] opacity-95 scale-102 hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent" />
              
              {/* Overlay Signature Name */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                <span className="text-amber-400 text-xs font-mono tracking-widest font-bold block uppercase">Founder Director</span>
                <span className="text-white text-lg font-bold block font-sans mt-0.5">{f.name}</span>
                <span className="text-blue-200 text-[10px] block mt-1">Fellow Chartered Accountant (ICAI)</span>
              </div>
            </div>

            {/* Decorative Grid Frame */}
            <div className="absolute -bottom-4 -right-4 w-2/3 h-1/2 border-r-4 border-b-4 border-amber-400 rounded-br-[32px] pointer-events-none -z-0" />
            <div className="absolute -top-4 -left-4 w-12 h-12 border-l-4 border-t-4 border-[#0F52BA] rounded-tl-xl pointer-events-none -z-0" />
          </div>

          {/* Right Column: Bio details */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Header and Experience */}
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-amber-600 uppercase">Executive biography</span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-blue-950 mt-1">
                {f.name}
              </h3>
              <p className="text-gray-500 text-sm font-semibold mt-1.5 flex items-center gap-1">
                <Briefcase className="w-4 h-4 text-[#0F52BA]" />
                <span>{f.role} — RC CA Academy Ballari</span>
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mt-4">
                {f.bio}
              </p>
            </div>

            {/* Education / Qualifications */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-blue-950 uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#0F52BA]" />
                <span>Qualifications & Memberships</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-500">
                {f.qualifications.map((qual, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{qual}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Teaching Philosophy Callout */}
            <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-blue-100/50 relative">
              <div className="absolute top-4 left-4 text-4xl text-blue-200 font-serif leading-none">“</div>
              <p className="text-xs sm:text-sm italic text-gray-600 leading-relaxed relative pl-6">
                {f.philosophy}
              </p>
            </div>

            {/* Achievements and Records */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-blue-950 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-5 h-5 text-[#0F52BA]" />
                <span>Academic Achievements</span>
              </h4>
              <div className="space-y-3">
                {f.achievements.map((ach, idx) => (
                  <div key={idx} className="flex gap-3 text-xs sm:text-sm text-gray-500">
                    <CheckCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{ach}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
