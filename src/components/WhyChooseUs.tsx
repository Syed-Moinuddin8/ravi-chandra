import {
  BookOpen,
  Award,
  CalendarDays,
  Target,
  FileText,
  UserCheck,
  Home,
  IndianRupee,
  HeartHandshake
} from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: <BookOpen className="w-6 h-6 text-[#0F52BA]" />,
      title: 'Concept-Based Teaching',
      desc: 'We eliminate rot learning. Complex business law standards and quantitative formulas are decoded through realistic corporate case-studies.',
    },
    {
      icon: <Award className="w-6 h-6 text-[#0F52BA]" />,
      title: 'Expert Faculty',
      desc: 'Direct mentorship under CA Ravi Chandra, FCA and top-ranking, highly experienced professors who are subject specialists.',
    },
    {
      icon: <CalendarDays className="w-6 h-6 text-[#0F52BA]" />,
      title: 'Weekly Mock Tests',
      desc: 'Exhaustive chapter-wise test series followed by direct evaluation and paper feedback to spot weak areas instantly.',
    },
    {
      icon: <Target className="w-6 h-6 text-[#0F52BA]" />,
      title: 'Exam Strategy Sessions',
      desc: 'Specialized masterclasses detailing paper writing techniques, time management hacks, and ICAI examiner scoring blueprints.',
    },
    {
      icon: <FileText className="w-6 h-6 text-[#0F52BA]" />,
      title: 'Printed Study Notes',
      desc: 'Updated study modules incorporating latest ICAI amendments, practice questions, previous year papers, and revision keys.',
    },
    {
      icon: <UserCheck className="w-6 h-6 text-[#0F52BA]" />,
      title: 'Personal Attention',
      desc: 'Small intake size per batch to ensure every single student’s doubts are addressed. High quality student-teacher ratios.',
    },
    {
      icon: <Home className="w-6 h-6 text-[#0F52BA]" />,
      title: 'Separate Hostel Facilities',
      desc: 'Safe, clean separate hostel/PG wings for boys and girls within walking distance, featuring healthy home-style dining and study hours.',
    },
    {
      icon: <IndianRupee className="w-6 h-6 text-[#0F52BA]" />,
      title: 'Affordable Fees',
      desc: 'Elite standard academic coaching priced transparently, featuring flexible EMI options and direct meritorious scholarships.',
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-[#0F52BA]" />,
      title: 'Lifetime Success Support',
      desc: 'Pay once. If you do not pass, attend subsequent batches free. We stand with you and coach you until you clear.',
    },
  ];

  return (
    <section id="why-choose-us-section" className="py-24 bg-gradient-to-b from-white to-[#F8FAFC] relative">
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-blue-50/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-[#0F52BA] font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            A Blueprint for Success
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            Unrivaled Academic Environment
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            At Ravi Chandra CA Academy, we look beyond static textbooks. We have engineered a premium ecosystem designed to make professional Chartered Accountancy exams structured and highly achievable.
          </p>
        </div>

        {/* 9 Grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((pt, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100/80 rounded-[22px] p-8 shadow-sm hover:shadow-xl hover:border-amber-400/40 transition-all duration-500 group relative flex flex-col"
            >
              {/* Corner Glow Accent */}
              <div className="absolute top-0 right-0 w-8 h-8 rounded-tr-[22px] border-t-2 border-r-2 border-amber-400/0 group-hover:border-amber-400/40 transition-all duration-500" />
              
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:scale-105 transition-all duration-300">
                <span className="group-hover:text-white transition-colors duration-300">
                  {pt.icon}
                </span>
              </div>

              {/* Text */}
              <h3 className="text-lg font-bold text-blue-950 font-sans mb-3 group-hover:text-blue-700 transition-colors duration-300">
                {pt.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {pt.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
