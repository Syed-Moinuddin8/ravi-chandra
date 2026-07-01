import { useState } from 'react';
import { FAQS } from '../data';
import { ChevronDown, ChevronUp, HelpCircle, MessagesSquare } from 'lucide-react';

export default function FAQAccordion() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'admissions' | 'courses' | 'hostel' | 'general'>('all');
  const [openId, setOpenId] = useState<string | null>('f1'); // Open first by default

  const filteredFAQs = activeCategory === 'all'
    ? FAQS
    : FAQS.filter(faq => faq.category === activeCategory);

  const categories = [
    { id: 'all', label: 'All FAQs' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'courses', label: 'Our Courses' },
    { id: 'hostel', label: 'Hostel PG' },
    { id: 'general', label: 'General Policy' },
  ];

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq-section" className="py-24 bg-gradient-to-b from-[#F8FAFC] to-white relative">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-50/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-700 font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            Clear, transparent answers regarding registrations, fees, schedules, repeat policies, and separate hostel facilities.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                // Auto reset open accordion to keep it tidy
                setOpenId(null);
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordions list */}
        <div className="space-y-4">
          {filteredFAQs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`bg-white border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-blue-200 shadow-md ring-1 ring-blue-50'
                    : 'border-gray-100 hover:border-gray-200 shadow-sm'
                }`}
              >
                {/* Trigger Row */}
                <button
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center gap-4 cursor-pointer group"
                >
                  <div className="flex items-center space-x-3.5">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors ${isOpen ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-500'}`} />
                    <span className={`text-sm sm:text-base font-bold font-sans transition-colors ${isOpen ? 'text-blue-900' : 'text-gray-700 group-hover:text-blue-700'}`}>
                      {faq.question}
                    </span>
                  </div>
                  
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${isOpen ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-gray-50 border-gray-100 text-gray-400'}`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {/* Collapsible Content */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-72 border-t border-gray-50 opacity-100 py-5 px-6 bg-blue-50/10' : 'max-h-0 opacity-0 overflow-hidden'
                  }`}
                >
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Help Center CTA */}
        <div className="mt-14 p-6 rounded-2xl border border-dashed border-gray-200 bg-white text-center max-w-lg mx-auto">
          <MessagesSquare className="w-8 h-8 text-amber-500 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-blue-950">Have a customized personal query?</h4>
          <p className="text-xs text-gray-400 leading-relaxed mt-1">
            Every CA aspirant has unique academic standing, commerce background, or hostel boarding needs. Our founder CA Ravi Chandra holds free 1-on-1 counseling calls daily.
          </p>
          <div className="mt-4 flex gap-3 justify-center">
            <a
              id="faq-whatsapp-cta"
              href="https://wa.me/919886997742"
              className="bg-[#25D366] hover:bg-[#20ba56] text-white text-[10px] font-mono font-bold tracking-wide px-4 py-2 rounded-full shadow-md flex items-center gap-1.5"
            >
              <span>WhatsApp Counselor</span>
            </a>
            <a
              id="faq-call-cta"
              href="tel:+919886997742"
              className="bg-blue-700 hover:bg-blue-800 text-white text-[10px] font-mono font-bold tracking-wide px-4 py-2 rounded-full shadow-md"
            >
              Call Admission Office
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
