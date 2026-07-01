import { BookOpen, UserCheck, Flame, ClipboardCheck, FileSearch, RefreshCcw, Landmark, Trophy, ArrowDown } from 'lucide-react';

export default function TeachingProcess() {
  const steps = [
    {
      icon: <BookOpen className="w-5 h-5 text-[#0F52BA]" />,
      title: '01. Concept Learning',
      desc: 'Deep theoretical breakdowns using physical printed books and intelligent digital smart boards.',
    },
    {
      icon: <UserCheck className="w-5 h-5 text-[#0F52BA]" />,
      title: '02. Daily Practice',
      desc: 'Compulsory homework sheets and 1-on-1 assignments reviewed by assistant mentors.',
    },
    {
      icon: <Flame className="w-5 h-5 text-[#0F52BA]" />,
      title: '03. Doubt Solving',
      desc: 'Post-lecture small desk counseling to resolve complicated tax and law clauses immediately.',
    },
    {
      icon: <ClipboardCheck className="w-5 h-5 text-[#0F52BA]" />,
      title: '04. Weekly Tests',
      desc: 'Rigorous weekend classroom testing mimicking the ICAI paper models and patterns.',
    },
    {
      icon: <FileSearch className="w-5 h-5 text-[#0F52BA]" />,
      title: '05. Mock Exams',
      desc: 'Complete full-portion trial runs under timed conditions with standard evaluators.',
    },
    {
      icon: <RefreshCcw className="w-5 h-5 text-[#0F52BA]" />,
      title: '06. Targeted Revision',
      desc: 'Rapid diagnostic revisions of high-yield exam chapters and past paper errors.',
    },
    {
      icon: <Landmark className="w-5 h-5 text-[#0F52BA]" />,
      title: '07. Final ICAI Exam',
      desc: 'Confidence-based writing in standard exam environments with direct faculty mental backing.',
    },
    {
      icon: <Trophy className="w-5 h-5 text-amber-500 animate-bounce" />,
      title: '08. Ultimate Success',
      desc: 'Clearing the exam on your very first shot and marching on to CA Intermediate!',
    },
  ];

  return (
    <section id="teaching-process-section" className="py-24 bg-gradient-to-b from-[#F8FAFC] to-white relative">
      <div className="absolute top-10 left-10 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-[#0F52BA] font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            A Proven Pedagogy
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            Our Interactive Teaching Process
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            An meticulous, step-by-step training blueprint that prepares commerce and non-commerce students to clear CA Foundation on their first attempt.
          </p>
        </div>

        {/* Visual Timeline Stepper Grid */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Connecting Gold Line for desktop */}
          <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-200 via-amber-300 to-emerald-300 -translate-x-1/2" />

          <div className="space-y-12">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`flex flex-col lg:flex-row items-center relative ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Outer Content Box */}
                  <div className="w-full lg:w-1/2 flex justify-center lg:justify-start px-4 lg:px-12">
                    <div
                      className={`bg-white border border-gray-100 p-6 rounded-[22px] shadow-sm hover:shadow-lg hover:border-amber-400/45 transition-all duration-300 w-full max-w-md relative group ${
                        isEven ? 'lg:text-right' : ''
                      }`}
                    >
                      {/* Top Accent Strip */}
                      <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-blue-600 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />

                      <div className={`flex items-center gap-3.5 mb-3 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                        <div className="w-10 h-10 bg-blue-50 group-hover:bg-blue-600 group-hover:text-white rounded-xl flex items-center justify-center shrink-0 transition-colors">
                          {step.icon}
                        </div>
                        <h4 className="text-base font-extrabold text-blue-950 font-sans">
                          {step.title}
                        </h4>
                      </div>
                      
                      <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* Bullet Marker Badge */}
                  <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center z-10">
                    <div className="w-9 h-9 rounded-full bg-white border-4 border-[#0F52BA] shadow-md flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                    </div>
                  </div>

                  {/* Mobile Indicator arrow */}
                  {idx < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center my-2">
                      <ArrowDown className="w-5 h-5 text-amber-500 animate-bounce" />
                    </div>
                  )}

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
