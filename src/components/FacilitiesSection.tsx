import { ShieldAlert, CheckCircle, Home, ShieldCheck, Heart, Coffee, BookOpen } from 'lucide-react';

interface FacilitiesSectionProps {
  openDemoModal: () => void;
}

export default function FacilitiesSection({ openDemoModal }: FacilitiesSectionProps) {
  const hostelPoints = [
    { icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />, title: 'High Security & Wardens', desc: '24/7 CCTV vigilance, secure lock systems, and onsite resident warden assistance.' },
    { icon: <Heart className="w-5 h-5 text-emerald-500" />, title: 'Hygienic Home-Style Food', desc: '100% vegetarian, nutritious regional Indian cuisine served three times a day.' },
    { icon: <Coffee className="w-5 h-5 text-emerald-500" />, title: 'Disciplined Study Hours', desc: 'Compulsory quiet research and self-study hours enforced in dedicated zones.' },
  ];

  const classroomPoints = [
    { icon: <BookOpen className="w-5 h-5 text-[#0F52BA]" />, title: 'Digital Smart Boards', desc: 'Syllabus visual lessons delivered via interactive 4K screens for better comprehension.' },
    { icon: <ShieldCheck className="w-5 h-5 text-[#0F52BA]" />, title: 'Climate Controlled Labs', desc: 'Fully air-conditioned halls ensuring comfort during long intensive prep schedules.' },
    { icon: <CheckCircle className="w-5 h-5 text-[#0F52BA]" />, title: 'Ergonomic Executive Seating', desc: 'Cushioned support seating and wide spacious desks designed for absolute focus.' },
  ];

  return (
    <section id="facilities-page" className="py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#0F52BA] font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            Academy Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            Separate Residential Hostel & Campus Facilities
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            Since CA exams require 12 to 14 hours of daily focus, we have engineered pristine, high-amenity classrooms and secure, comfortable PG accommodations.
          </p>
        </div>

        {/* Section 1: Hostel PG Layout (Split layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24">
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-[32px] overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=800&auto=format&fit=crop"
                alt="Premium Hostel Study Room"
                className="w-full object-cover aspect-[4/3] scale-102 hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/95 backdrop-blur shadow text-center sm:text-left">
                <span className="text-[10px] font-mono tracking-widest text-amber-600 font-bold uppercase">Separate PG accommodations</span>
                <h4 className="text-blue-950 text-sm font-bold mt-1">
                  Walking Distance Rooms (Boys & Girls Wings)
                </h4>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 w-1/3 h-1/3 border-b-4 border-l-4 border-amber-400 rounded-bl-[32px] pointer-events-none" />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-widest text-emerald-700 font-bold font-mono bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100/50">
              Comfortable, Disciplined Living
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-blue-950">
              Separate Girls & Boys Premium Hostels
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              We understand that safety is the absolute primary concern of out-station parents residing in nearby villages and cities like Hosapete, Siruguppa, and Gangavathi. Our PG accommodations offer high security, complete support wardens, and separate wings entirely for boys and girls.
            </p>

            <div className="space-y-4 pt-2">
              {hostelPoints.map((pt, idx) => (
                <div key={idx} className="flex gap-3.5 p-4 rounded-2xl bg-gray-50 border border-gray-100/50 hover:bg-gray-100/50 transition-colors">
                  <div className="mt-1 bg-white p-1.5 rounded-lg border border-gray-100 shadow-sm shrink-0">
                    {pt.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-blue-950">{pt.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{pt.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 2: Classroom Facilities Layout (Split reversed) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 lg:order-2 relative">
            <div className="relative z-10 rounded-[32px] overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop"
                alt="Elite classroom lecture study area"
                className="w-full object-cover aspect-[4/3] scale-102 hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/95 backdrop-blur shadow text-center sm:text-left">
                <span className="text-[10px] font-mono tracking-widest text-[#0F52BA] font-bold uppercase">Modern study ecosystem</span>
                <h4 className="text-blue-950 text-sm font-bold mt-1">
                  Air-Conditioned Digital smart class
                </h4>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-1/3 h-1/3 border-t-4 border-r-4 border-amber-400 rounded-tr-[32px] pointer-events-none" />
          </div>

          <div className="lg:col-span-6 lg:order-1 space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#0F52BA] font-bold font-mono bg-blue-50 px-3 py-1 rounded-full border border-blue-100/50">
              Aspirational Study Spaces
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-blue-950">
              State-of-the-Art Smart Lecture Halls
            </h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Dull, cramped coaching benches can make deep focus difficult. Our Ballari campus features modern, highly ventilated spaces configured with digital 4K smart screens, ensuring complex accounting illustrations and board notes are fully transparent and memorable.
            </p>

            <div className="space-y-4 pt-2">
              {classroomPoints.map((pt, idx) => (
                <div key={idx} className="flex gap-3.5 p-4 rounded-2xl bg-gray-50 border border-gray-100/50 hover:bg-gray-100/50 transition-colors">
                  <div className="mt-1 bg-white p-1.5 rounded-lg border border-gray-100 shadow-sm shrink-0">
                    {pt.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-blue-950">{pt.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{pt.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 text-center sm:text-left">
              <button
                onClick={openDemoModal}
                className="bg-[#0F52BA] hover:bg-blue-800 text-white font-bold px-7 py-3 rounded-full shadow-lg hover:shadow-blue-200 transition-colors text-xs sm:text-sm border border-amber-400"
              >
                Schedule a Campus Tour
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
