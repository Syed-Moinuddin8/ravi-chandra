import { motion } from 'motion/react';
import { CheckCircle2, Award, Calendar, BookOpen, HeartHandshake } from 'lucide-react';

export default function AboutSection() {
  const counters = [
    { value: '5,000+', label: 'Aspirants Guided', icon: <BookOpen className="w-4 h-4 text-amber-500" /> },
    { value: '120+', label: 'Ranks & Distinctions', icon: <Award className="w-4 h-4 text-amber-500" /> },
    { value: '75%+', label: 'Passing Success Rate', icon: <CheckCircle2 className="w-4 h-4 text-amber-500" /> },
    { value: '15+', label: 'Years Academic Legacy', icon: <Calendar className="w-4 h-4 text-amber-500" /> },
  ];

  const highlights = [
    {
      title: 'Our Core Mission',
      description: 'To turn Ballari into an academic nursery for elite Chartered Accountants by offering conceptual teaching and unyielding mentor guidance.',
      icon: <CheckCircle2 className="w-5 h-5 text-[#0F52BA] shrink-0" />
    },
    {
      title: 'Our Success Philosophy',
      description: 'We believe every student has the capacity to master commercial taxation, math, and accounting laws if they receive structured guidance and continuous feedback.',
      icon: <HeartHandshake className="w-5 h-5 text-[#0F52BA] shrink-0" />
    }
  ];

  return (
    <section id="about-us-section" className="py-24 bg-white relative overflow-hidden">
      {/* Abstract structural designs */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-40 pointer-events-none -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Premium Framing Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-[28px] overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop"
                alt="Students studying at RC Academy"
                className="w-full object-cover aspect-[4/5] hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-blue-900/10 to-transparent" />
              
              {/* Overlay Stat */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur border border-white/20 rounded-2xl p-4 shadow-xl">
                <span className="text-[10px] font-mono tracking-widest text-amber-600 font-bold uppercase block">Official Academy Vision</span>
                <span className="text-sm font-semibold text-blue-950 block mt-1 leading-snug">
                  "Guiding the leaders of India’s economic and corporate financial landscape."
                </span>
              </div>
            </div>

            {/* Decorative Gold Border Offset */}
            <div className="absolute -bottom-4 -left-4 w-1/2 h-1/2 rounded-[28px] border-4 border-amber-400 -z-0 pointer-events-none" />
            <div className="absolute -top-4 -right-4 w-1/3 h-1/3 rounded-[28px] bg-blue-50 -z-0 pointer-events-none" />
          </div>

          {/* Right Column: Narrative Content */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-widest text-blue-700 font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
                Pristine Educational Standards
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
                Why Thousands of Students Trust RC CA Academy
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mt-4">
                Located in the heart of Ballari, Karnataka, Ravi Chandra CA Academy was founded with a singular, high-integrity purpose: to change the narrative around CA preparation. We do not support rote memorization. Our pedagogical framework is modeled after elite international business universities.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">
                Under the direct tutelage of CA Ravi Chandra, FCA, we break down complex ICAI standards into practical, life-like corporate studies, ensuring students excel not just in exams, but in their eventual careers.
              </p>
            </div>

            {/* Structured Mission/Success points */}
            <div className="space-y-4">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 transition-colors duration-300">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="text-base font-bold text-blue-950">{item.title}</h4>
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Counters Panel */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-100">
              {counters.map((counter, idx) => (
                <div key={idx} className="flex flex-col">
                  <div className="flex items-center space-x-1.5 mb-1">
                    {counter.icon}
                    <span className="text-2xl font-bold font-mono text-[#0F52BA] tracking-tight">{counter.value}</span>
                  </div>
                  <span className="text-xs text-gray-400 font-sans font-medium">{counter.label}</span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
