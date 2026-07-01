import { useState } from 'react';
import { COURSES } from '../data';
import { BookOpen, Clock, Calendar, CheckCircle, Lock, GraduationCap, ChevronRight, Download } from 'lucide-react';

interface CoursesSectionProps {
  setCurrentPage: (page: string) => void;
  openDemoModal: () => void;
}

export default function CoursesSection({ setCurrentPage, openDemoModal }: CoursesSectionProps) {
  const [activeSubjectTab, setActiveSubjectTab] = useState('acc');

  const mainCourse = COURSES.find(c => c.id === 'ca-foundation');
  const comingSoonCourses = COURSES.filter(c => c.status === 'coming-soon');

  const handleEnquire = () => {
    setCurrentPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="courses-section" className="py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-[#0F52BA] font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            Professional Curriculums
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            Chartered Accountancy Learning Paths
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            Fully aligned with the latest updated guidelines of the Institute of Chartered Accountants of India (ICAI).
          </p>
        </div>

        {/* Course Grid: Major active program + coming soon items */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Course: CA Foundation Detailed (Left) */}
          {mainCourse && (
            <div className="lg:col-span-8 bg-gradient-to-br from-white to-[#F8FAFC] border border-blue-100/80 rounded-[32px] p-8 sm:p-10 shadow-lg hover:shadow-xl transition-all duration-500 relative overflow-hidden">
              {/* Badge */}
              <div className="absolute top-0 right-0 bg-[#0F52BA] text-white text-xs font-bold font-mono px-5 py-2.5 rounded-bl-[20px] shadow border-b border-l border-amber-400/30">
                {mainCourse.badge}
              </div>

              <div className="max-w-3xl">
                <span className="text-xs uppercase tracking-widest text-amber-600 font-bold font-mono">Comprehensive Batch 2026</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-blue-950 font-sans tracking-tight mt-1">
                  {mainCourse.name}
                </h3>
                <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                  {mainCourse.description}
                </p>

                {/* Meta details bar */}
                <div className="flex flex-wrap gap-4 mt-6">
                  <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm text-xs font-semibold text-gray-700">
                    <Clock className="w-3.5 h-3.5 text-[#0F52BA]" />
                    <span>{mainCourse.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm text-xs font-semibold text-gray-700">
                    <Calendar className="w-3.5 h-3.5 text-[#0F52BA]" />
                    <span className="text-amber-700">{mainCourse.startingBatch}</span>
                  </div>
                </div>

                {/* Sub-Tabs of Subjects */}
                <div className="mt-10">
                  <h4 className="text-base font-extrabold text-blue-950 mb-4 flex items-center space-x-2">
                    <BookOpen className="w-5 h-5 text-[#0F52BA]" />
                    <span>Curriculum Syllabus Break-down</span>
                  </h4>

                  {/* Horizontal Tabs List */}
                  <div className="flex flex-wrap gap-2 border-b border-gray-100 pb-3">
                    {mainCourse.subjects.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => setActiveSubjectTab(sub.id)}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 ${
                          activeSubjectTab === sub.id
                            ? 'bg-[#0F52BA] text-white shadow-md shadow-blue-700/20'
                            : 'bg-white border border-gray-100 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>

                  {/* Tab Details */}
                  <div className="mt-5 p-5 rounded-2xl bg-white border border-gray-100 min-h-[120px]">
                    {mainCourse.subjects.map((sub) => {
                      if (sub.id !== activeSubjectTab) return null;
                      return (
                        <div key={sub.id} className="animate-fade-in">
                          <span className="text-[10px] font-mono tracking-widest text-amber-600 font-bold uppercase">{sub.code}</span>
                          <h5 className="text-base font-bold text-blue-950 mt-1">{sub.name}</h5>
                          <p className="text-sm text-gray-500 leading-relaxed mt-2">{sub.description}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Features Checklist */}
                <div className="mt-10">
                  <h4 className="text-base font-extrabold text-blue-950 mb-4">What is Included inside the Tuition?</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {mainCourse.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-3 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Syllabus & Enquire Call-to-actions */}
                <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={openDemoModal}
                    className="bg-[#0F52BA] hover:bg-blue-800 text-white font-bold px-7 py-3.5 rounded-full shadow-lg hover:shadow-blue-200 transition-all duration-300 text-sm flex items-center justify-center space-x-2 border border-amber-400"
                  >
                    <span>Book 3-Day Free Demo</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleEnquire}
                    className="bg-white hover:bg-gray-50 text-blue-950 border border-blue-100 font-semibold px-7 py-3.5 rounded-full transition-all duration-300 text-sm flex items-center justify-center space-x-2"
                  >
                    <Download className="w-4 h-4 text-amber-500" />
                    <span>Download Syllabus PDF</span>
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* Coming Soon: CA Inter & Final (Right Side Column) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            <div className="bg-white/80 p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest font-mono mb-4">Academic Progression Path</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                RC CA Academy supports students through their entire journey. Once you clear the Foundation milestone, proceed seamlessly onto Intermediate coaching.
              </p>
            </div>

            {comingSoonCourses.map((c) => (
              <div
                key={c.id}
                className="bg-gradient-to-br from-white to-[#F8FAFC] border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group"
              >
                {/* Overlay coming soon block */}
                <div className="absolute top-3 right-3 bg-amber-500/10 text-amber-700 text-[10px] font-bold tracking-widest font-mono px-3 py-1 rounded-full border border-amber-500/20">
                  Coming Soon
                </div>

                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-[#0F52BA] transition-all duration-300">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-[#0F52BA] uppercase font-semibold">{c.badge}</span>
                    <h4 className="text-base font-bold text-gray-700 group-hover:text-blue-950 transition-colors">{c.name}</h4>
                  </div>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed">
                  {c.description}
                </p>

                <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center text-[10px] font-semibold text-gray-400 font-mono">
                  <span>Duration: {c.duration}</span>
                  <button
                    onClick={handleEnquire}
                    className="text-[#0F52BA] hover:text-blue-800 hover:underline transition-colors flex items-center"
                  >
                    <span>Get Notified</span>
                    <ChevronRight className="w-3 h-3 ml-0.5" />
                  </button>
                </div>
              </div>
            ))}

            {/* Achievement highlight card */}
            <div className="bg-gradient-to-br from-[#0F52BA] to-[#0A1D37] text-white rounded-3xl p-6 shadow-xl relative overflow-hidden border border-amber-400/20">
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full blur-xl" />
              <GraduationCap className="w-10 h-10 text-amber-400 mb-3" />
              <h4 className="text-base font-bold text-white tracking-tight">Need Career Consultation?</h4>
              <p className="text-blue-100 text-xs mt-1.5 leading-relaxed">
                Confused about registration dates, curriculum updates, or registration with ICAI? Chat directly with our counselor.
              </p>
              <div className="mt-4 flex gap-3">
                <a
                  href="tel:+919886997742"
                  className="bg-amber-400 hover:bg-amber-500 text-blue-950 text-[10px] font-bold px-4 py-2.5 rounded-full transition-colors"
                >
                  Call +91 98869 97742
                </a>
                <button
                  onClick={handleEnquire}
                  className="bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold px-4 py-2.5 rounded-full transition-colors"
                >
                  Enquire Now
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
