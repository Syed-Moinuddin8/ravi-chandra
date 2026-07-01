import { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data';
import { Star, ShieldCheck, Quote, ChevronLeft, ChevronRight, Play, Award } from 'lucide-react';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto sliding carousel effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials-section" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-50/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-blue-700 font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            Student & Parent Endorsements
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            Words from our RC Academy Community
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            Real experiences from families, scholars, and future professionals who have walked the path of success with us.
          </p>
        </div>

        {/* Dynamic Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Google rating summary + Video story card */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Google Rating Card */}
            <div className="bg-[#F8FAFC] border border-blue-100/50 p-6 rounded-3xl shadow-sm">
              <div className="flex items-center gap-4">
                {/* Visual Google Logo G representation */}
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center font-bold text-lg shadow-sm text-blue-600 font-serif">
                  G
                </div>
                <div>
                  <h4 className="text-base font-bold text-blue-950">Google Business Verified</h4>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-sm font-bold text-blue-900">4.9 / 5.0</span>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed mt-4">
                Based on 180+ student & parent written submissions on our official Ballari maps location. Consistently voted Ballari's top accounting center.
              </p>
            </div>

            {/* Video Testimonial Placeholder */}
            <div className="rounded-3xl overflow-hidden relative group shadow-xl border border-gray-100 bg-[#0A1D37] aspect-[4/3] max-w-md mx-auto lg:mx-0">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop"
                alt="Student documentary video cover"
                className="w-full h-full object-cover opacity-85 group-hover:scale-103 transition-transform duration-500 select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-900/30 to-transparent" />
              
              {/* Pulsing Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  id="btn-play-video"
                  className="w-16 h-16 rounded-full bg-amber-400 text-blue-950 flex items-center justify-center shadow-2xl border-4 border-white/40 group-hover:bg-amber-500 group-hover:scale-110 transition-all duration-300 animate-pulse cursor-pointer"
                >
                  <Play className="w-6 h-6 fill-blue-950 text-blue-950 ml-1" />
                </button>
              </div>

              {/* Title Overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[9px] font-mono tracking-widest text-amber-400 font-bold uppercase">Video success documentary</span>
                <h4 className="text-white text-sm font-bold mt-1 leading-snug">
                  Hear Rohini K. and Her Father describe the safe girls hostel & classroom experience
                </h4>
              </div>
            </div>

          </div>

          {/* Right Column: Sliding Carousel Review */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#F8FAFC] to-white border border-gray-100 rounded-[32px] p-8 sm:p-12 shadow-sm relative">
            <Quote className="absolute top-8 left-8 w-12 h-12 text-blue-100" />

            {/* Slide item */}
            <div className="min-h-[220px] flex flex-col justify-between relative z-10">
              <div className="space-y-4">
                {/* Star rating */}
                <div className="flex text-amber-400">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-600 text-base sm:text-lg italic leading-relaxed font-sans">
                  " {current.content} "
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-100">
                <img
                  src={current.avatarUrl}
                  alt={current.name}
                  className="w-12 h-12 rounded-full object-cover border border-gray-100"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-extrabold text-blue-950">
                    {current.name}
                  </h4>
                  <span className="text-xs text-gray-400 font-medium">
                    {current.role}
                  </span>
                </div>
                
                {/* Verified badge */}
                <span className="ml-auto inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-mono font-bold px-2 py-1 rounded-md border border-emerald-100/50">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Verified</span>
                </span>
              </div>
            </div>

            {/* Carousel Navigation buttons */}
            <div className="flex gap-2.5 mt-8 justify-end relative z-10">
              <button
                id="testimonial-prev"
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 flex items-center justify-center hover:border-blue-500 hover:text-blue-600 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                id="testimonial-next"
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 flex items-center justify-center hover:border-blue-500 hover:text-blue-600 transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Sliders active marker index circles */}
            <div className="absolute bottom-12 left-12 flex gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentIndex === i ? 'bg-blue-600 w-5' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
