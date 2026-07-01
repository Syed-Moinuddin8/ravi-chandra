import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Star, GraduationCap, Users, CheckCircle, BookOpen } from 'lucide-react';

interface HeroProps {
  setCurrentPage: (page: string) => void;
  openDemoModal: () => void;
}

export default function Hero({ setCurrentPage, openDemoModal }: HeroProps) {
  const [activeCardTab, setActiveCardTab] = useState<'foundation' | 'intermediate'>('foundation');
  // Statistics items
  const stats = [
    {
      icon: <Users className="w-5 h-5 text-amber-400" />,
      value: '500+',
      label: 'Students Trained',
    },
    {
      icon: <Star className="w-5 h-5 text-amber-400" />,
      value: '98%',
      label: 'Satisfaction',
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-amber-400" />,
      value: '100%',
      label: 'ICAI Curriculum',
    },
    {
      icon: <GraduationCap className="w-5 h-5 text-amber-400" />,
      value: 'Life',
      label: 'Time Support',
    },
  ];

  return (
    <section id="hero-section" className="relative min-h-[720px] lg:h-screen w-full overflow-hidden flex items-center bg-slate-50 pt-28 pb-20 lg:py-0">
      
      {/* Background Slices for Professional Polish Theme */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        {/* Skewed Hero Background */}
        <div
          className="absolute inset-y-0 left-0 w-full lg:w-[63%] -skew-x-6 lg:-skew-x-12 -translate-x-12 lg:-translate-x-24 shadow-2xl z-10"
          style={{
            background: 'linear-gradient(135deg, #0F52BA 0%, #0A1D37 100%)'
          }}
        />
        {/* Dot pattern overlay inside skewed background */}
        <div
          className="absolute inset-y-0 left-0 w-full lg:w-[63%] -skew-x-6 lg:-skew-x-12 -translate-x-12 lg:-translate-x-24 z-10 opacity-15 mix-blend-overlay"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }}
        />
        
        {/* Subtle decorative lights on the right */}
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column (60%) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
            
            {/* Five Star Badge */}
            <motion.div
              id="hero-badge"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 shadow-xl w-fit"
            >
              <div className="flex space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-white text-[10px] sm:text-xs font-semibold tracking-wider uppercase font-mono">
                Trusted by Future Chartered Accountants
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display text-white tracking-tight leading-tight"
            >
              Become a{' '}
              <span className="gold-gradient font-black">
                Chartered Accountant
              </span>{' '}
              with Confidence
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              id="hero-subheading"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="text-blue-50/90 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed"
            >
              Complete exam-oriented CA Foundation coaching with concept-based teaching, personal mentorship, and lifetime success support. Designed for Ballari's next generation of leaders.
            </motion.p>

            {/* Action Call buttons */}
            <motion.div
              id="hero-actions"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row gap-4 w-full max-w-md pt-2"
            >
              <button
                id="hero-btn-demo"
                onClick={openDemoModal}
                className="w-full sm:w-auto bg-white hover:bg-gray-50 text-[#0F52BA] font-bold px-8 py-4 rounded-full shadow-2xl hover:scale-102 transition-all duration-300 flex items-center justify-center space-x-2 border border-amber-400/50 cursor-pointer"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="w-4 h-4 text-[#0F52BA]" />
              </button>
              
              <button
                id="hero-btn-courses"
                onClick={() => {
                  setCurrentPage('courses');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:border-white font-bold px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Explore Courses</span>
              </button>
            </motion.div>

            {/* Floating Premium Statistics */}
            <motion.div
              id="hero-stats"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
              className="w-full max-w-xl grid grid-cols-4 gap-4 pt-6 border-t border-white/10 mt-6"
            >
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col text-left">
                  <span className="text-white text-xl sm:text-2xl font-bold font-mono tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-blue-200/75 tracking-wider uppercase font-bold mt-0.5 leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right Column (40%) - Floating Interactive Glass Card */}
          <div className="lg:col-span-5 relative flex flex-col justify-center items-center lg:items-end">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 2 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="glass-card p-6 sm:p-7 flex flex-col gap-5 w-full max-w-sm relative shadow-2xl"
            >
              {/* Admissions Open Live Tag */}
              <div className="absolute -top-5 -right-3 sm:-right-5 bg-white border border-gray-100 shadow-lg rounded-full py-2 px-4 flex items-center gap-2 transform rotate-6 border-amber-400">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F52BA] font-mono">
                  Admissions Open
                </span>
              </div>

              {/* Tab Selector */}
              <div className="flex bg-slate-100/80 p-1 rounded-xl border border-slate-200/50">
                <button
                  onClick={() => setActiveCardTab('foundation')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                    activeCardTab === 'foundation'
                      ? 'bg-white text-[#0F52BA] shadow-sm font-extrabold'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  CA Foundation
                </button>
                <button
                  onClick={() => setActiveCardTab('intermediate')}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                    activeCardTab === 'intermediate'
                      ? 'bg-white text-[#0F52BA] shadow-sm font-extrabold'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  CA Intermediate
                </button>
              </div>

              {/* Card Header & Content Container */}
              <AnimatePresence mode="wait">
                {activeCardTab === 'foundation' ? (
                  <motion.div
                    key="foundation"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4"
                  >
                    {/* Card Header */}
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-[#0F52BA]/10 flex items-center justify-center text-[#0F52BA] border border-[#0F52BA]/20 shrink-0">
                        <GraduationCap className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-lg sm:text-xl text-slate-800 tracking-tight font-display">CA Foundation</h3>
                        <p className="text-xs text-slate-500 font-medium">Regular Batch Starts July 15th</p>
                      </div>
                    </div>

                    {/* Feature highlights rows */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                        <span className="text-xs sm:text-sm font-semibold text-slate-700">Accounting Mastery</span>
                        <span className="text-[10px] font-bold text-[#D4AF37] uppercase bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Expert Led</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                        <span className="text-xs sm:text-sm font-semibold text-slate-700">Business Laws</span>
                        <span className="text-[10px] font-bold text-[#D4AF37] uppercase bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Written Notes</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                        <span className="text-xs sm:text-sm font-semibold text-slate-700">Quantitative Aptitude</span>
                        <span className="text-[10px] font-bold text-[#D4AF37] uppercase bg-amber-50 px-2 py-0.5 rounded border border-amber-200">Daily Practice</span>
                      </div>
                    </div>

                    {/* Footer social stats */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex -space-x-2.5">
                        <div className="w-7 h-7 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[10px] font-bold text-[#0F52BA]">A</div>
                        <div className="w-7 h-7 rounded-full border-2 border-white bg-amber-100 flex items-center justify-center text-[10px] font-bold text-amber-700">B</div>
                        <div className="w-7 h-7 rounded-full border-2 border-white bg-emerald-100 flex items-center justify-center text-[10px] font-bold text-emerald-700">S</div>
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium tracking-tight">
                        +12 students joined this week
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="intermediate"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-4"
                  >
                    {/* Card Header */}
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center text-[#D4AF37] border border-amber-200 shrink-0">
                        <BookOpen className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-lg sm:text-xl text-slate-800 tracking-tight font-display">CA Intermediate</h3>
                        <p className="text-xs text-slate-500 font-medium">Admissions Open for Nov 2026</p>
                      </div>
                    </div>

                    {/* Feature highlights rows */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                        <span className="text-xs sm:text-sm font-semibold text-slate-700">Advanced Accounting</span>
                        <span className="text-[10px] font-bold text-[#0F52BA] uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-100/50">CA Ravi Chandra</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                        <span className="text-xs sm:text-sm font-semibold text-slate-700">Corporate & Other Laws</span>
                        <span className="text-[10px] font-bold text-[#0F52BA] uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-100/50">Specialist Faculty</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                        <span className="text-xs sm:text-sm font-semibold text-slate-700">Taxation & Costing</span>
                        <span className="text-[10px] font-bold text-[#0F52BA] uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-100/50">Detailed RTPs</span>
                      </div>
                    </div>

                    {/* Footer social stats */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex -space-x-2.5">
                        <div className="w-7 h-7 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[10px] font-bold text-[#0F52BA]">K</div>
                        <div className="w-7 h-7 rounded-full border-2 border-white bg-amber-100 flex items-center justify-center text-[10px] font-bold text-amber-700">R</div>
                        <div className="w-7 h-7 rounded-full border-2 border-white bg-emerald-100 flex items-center justify-center text-[10px] font-bold text-emerald-700">P</div>
                      </div>
                      <span className="text-[11px] text-amber-600 font-extrabold tracking-tight">
                        Admissions filling fast!
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </div>

        </div>
      </div>

      {/* Floating Scroll Indicator (Visible on desktop) */}
      <div className="absolute bottom-6 lg:left-[74%] -translate-x-1/2 hidden lg:flex flex-col items-center space-y-1.5 select-none pointer-events-none z-30 opacity-70">
        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.3em] font-mono">Scroll</span>
        <div className="w-4.5 h-8 border border-slate-400 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-1.5 h-2 bg-[#0F52BA] rounded-full"
          />
        </div>
      </div>

    </section>
  );
}
