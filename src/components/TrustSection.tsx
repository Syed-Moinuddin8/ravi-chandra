import { BookOpen, HelpCircle, UserCheck, ShieldCheck, ClipboardList, Home } from 'lucide-react';

export default function TrustSection() {
  const trustCards = [
    {
      icon: <BookOpen className="w-8 h-8 text-[#0F52BA]" />,
      title: 'Concept-Based Teaching',
      description: 'Ditching boring memorization. We teach accounting and legal principles through real-world commercial scenarios.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-[#0F52BA]" />,
      title: 'ICAI Curriculum',
      description: 'Fully aligned with the latest updated guidelines, RTPs, and paper formats announced by ICAI.',
    },
    {
      icon: <UserCheck className="w-8 h-8 text-[#0F52BA]" />,
      title: 'Personal Mentorship',
      description: 'Every student is matched with a senior mentor who reviews daily mock answers and gives feedback.',
    },
    {
      icon: <HelpCircle className="w-8 h-8 text-[#0F52BA]" />,
      title: 'Lifetime Coaching Support',
      description: 'Pay once. If you do not pass, you can attend subsequent regular coaching batches for free until you clear.',
    },
    {
      icon: <ClipboardList className="w-8 h-8 text-[#0F52BA]" />,
      title: 'Weekly Mock Tests',
      description: 'Exhaustive chapter-wise evaluations coupled with direct evaluation feedback to track growth.',
    },
    {
      icon: <Home className="w-8 h-8 text-[#0F52BA]" />,
      title: 'Separate PG Facilities',
      description: 'Clean, secure, disciplined separate hostel/PG quarters for boys and girls with study rooms.',
    },
  ];

  return (
    <section id="trust-section" className="py-20 bg-gradient-to-b from-[#F8FAFC] to-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-50 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-700 font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            Why Ravi Chandra CA Academy
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            The Pillars of Our Academic Excellence
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            Designed to match the elite educational standards of global business academies, making professional CA coaching fully structured and dependable.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trustCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white/65 backdrop-blur-md border border-gray-100 rounded-[22px] p-8 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-amber-400/40 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Subtle top amber glow lines */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-amber-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-500">
                <div className="group-hover:text-white transition-colors duration-500">
                  {card.icon}
                </div>
              </div>

              {/* Card Titles & Description */}
              <h3 className="text-lg font-bold text-blue-950 font-sans group-hover:text-blue-700 transition-colors duration-300">
                {card.title}
              </h3>
              
              <p className="text-sm text-gray-500 leading-relaxed mt-3">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
