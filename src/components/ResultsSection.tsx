import { RANK_HOLDERS } from '../data';
import { Award, Star, CheckCircle, GraduationCap } from 'lucide-react';

export default function ResultsSection() {
  const statistics = [
    { value: '120+', label: 'Distinctions & All India Ranks' },
    { value: '75%+', label: 'Consistent Passing Rate' },
    { value: '368/400', label: 'Highest Dec 2025 Score' },
    { value: '1st', label: 'Rank Coaching in Ballari District' },
  ];

  return (
    <section id="results-section" className="py-24 bg-gradient-to-b from-white to-[#F8FAFC] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-amber-50 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-[#0F52BA] font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            Hall of Academic Fame
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            Outstanding Toppers & Rank Holders
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            Proof of our commitment to conceptual education. Read about the outstanding scores secured by our students in the official ICAI CA Foundation exams.
          </p>
        </div>

        {/* Dynamic Statistics Block */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {statistics.map((stat, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-[#0F52BA] to-[#0A1D37] text-white p-6 rounded-2xl shadow-md border border-white/10 hover:scale-103 transition-transform"
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-amber-300 tracking-tight">
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs text-blue-100 font-medium font-sans uppercase tracking-wider mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Toppers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {RANK_HOLDERS.map((topper) => (
            <div
              key={topper.id}
              className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
            >
              {/* Photo header with overlay */}
              <div className="relative h-64 overflow-hidden bg-gray-50">
                <img
                  src={topper.imageUrl}
                  alt={topper.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Score badge */}
                <div className="absolute top-4 left-4 bg-amber-400 text-blue-950 text-[10px] font-black uppercase font-mono px-3 py-1.5 rounded-full shadow border border-amber-300 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-blue-950 text-blue-950" />
                  <span>{topper.rank}</span>
                </div>

                {/* Background shadow fade */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
                
                {/* Student details overlay on photo */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="text-white text-base font-bold font-sans">
                    {topper.name}
                  </h4>
                  <span className="text-amber-400 text-[10px] font-semibold tracking-wider font-mono block">
                    {topper.year}
                  </span>
                </div>
              </div>

              {/* Message quote */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-semibold text-[#0F52BA] uppercase tracking-widest block font-mono">Topper's Review</span>
                  <p className="text-xs text-gray-500 leading-relaxed italic mt-2">
                    " {topper.message} "
                  </p>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-50 flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  <GraduationCap className="w-4 h-4 text-[#0F52BA]" />
                  <span>{topper.score}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Verification Footer banner */}
        <div className="mt-16 p-6 rounded-2xl bg-white border border-blue-50/80 text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <Award className="w-10 h-10 text-amber-500 shrink-0" />
          <div className="sm:text-left">
            <h5 className="text-sm font-bold text-blue-950">100% Genuine Auditor-Verified Scores</h5>
            <p className="text-xs text-gray-500 leading-relaxed mt-0.5">
              Every score, register ID, and photograph published above belongs to registered classroom students of RC CA Academy. We invite audit verification of our registration books.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
