import { useState, useEffect } from 'react';
import { ArrowUp, Phone, MessageSquare } from 'lucide-react';

export default function FloatButtons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div id="floating-actions-container" className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3.5 select-none">
      
      {/* Floating WhatsApp Chat */}
      <a
        id="float-whatsapp"
        href="https://wa.me/919886997742"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-110 hover:bg-[#20ba56] transition-all duration-300 relative group cursor-pointer border border-white/20"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-white text-[#25D366]" />
        
        {/* Hover Label */}
        <span className="absolute right-14 bg-white/95 text-[#128C7E] font-extrabold text-[10px] font-mono tracking-wider px-3 py-1.5 rounded-lg shadow-md border border-gray-100 uppercase opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 shrink-0 whitespace-nowrap">
          WhatsApp Chat
        </span>
      </a>

      {/* Floating Call Counselors */}
      <a
        id="float-call"
        href="tel:+919886997742"
        className="w-12 h-12 rounded-full bg-[#0F52BA] text-white flex items-center justify-center shadow-xl hover:scale-110 hover:bg-blue-800 transition-all duration-300 relative group cursor-pointer border border-amber-400/50"
        title="Call Counselor Now"
      >
        <Phone className="w-5 h-5 text-amber-400" />
        
        {/* Hover Label */}
        <span className="absolute right-14 bg-[#0A1D37] text-white font-extrabold text-[10px] font-mono tracking-wider px-3 py-1.5 rounded-lg shadow-md border border-white/5 uppercase opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 shrink-0 whitespace-nowrap">
          Call Admissions
        </span>
      </a>

      {/* Back to Top */}
      {isVisible && (
        <button
          id="float-back-to-top"
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-white text-gray-700 hover:text-blue-700 flex items-center justify-center shadow-xl hover:scale-110 hover:bg-gray-50 transition-all duration-300 border border-gray-100 animate-fade-in cursor-pointer"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}
