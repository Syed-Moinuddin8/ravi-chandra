import { Award, Mail, Phone, MapPin, ArrowRight, Shield, Globe, ExternalLink } from 'lucide-react';
import AcademyLogo from './AcademyLogo';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const handleLinkClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-[#0A1D37] text-gray-300 border-t border-blue-950">
      {/* Top Footer Banner */}
      <div className="bg-[#0F52BA] text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Subtle dot overlay pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-400 font-mono font-bold">Start Your Journey Today</span>
            <h3 className="text-2xl sm:text-3xl font-bold font-sans tracking-tight mt-1 text-white">
              Enroll in Ballari’s Most Trusted CA Academy
            </h3>
            <p className="text-blue-100 text-sm mt-2 max-w-xl">
              Get access to expert mentorship, exhaustive printed materials, and separate hostel facilities.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <button
              id="footer-banner-enquire"
              onClick={() => handleLinkClick('contact')}
              className="bg-amber-400 hover:bg-amber-500 text-blue-950 font-bold px-6 py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer"
            >
              Enquire Now
            </button>
            <a
              id="footer-banner-call"
              href="tel:+919886997742"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Counselor</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2.5 cursor-pointer group" onClick={() => handleLinkClick('home')}>
              <div className="text-amber-400 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shrink-0">
                <AcademyLogo className="w-11 h-11" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-white text-base md:text-lg font-black tracking-tight uppercase leading-tight whitespace-nowrap">
                  Ravi Chandra
                </span>
                <span className="text-[10px] sm:text-[11px] md:text-xs uppercase tracking-[0.22em] font-extrabold font-mono text-amber-400 whitespace-nowrap mt-0.5 leading-none">
                  CA ACADEMY
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              India’s elite educational gateway for Chartered Accountancy in Ballari, Karnataka. Providing premier Concept-Based Teaching, Personal Mentorship, and lifetime guarantees.
            </p>
            <div className="flex space-x-3">
              <span className="text-xs bg-blue-950 text-blue-300 px-3 py-1.5 rounded-md border border-blue-900/50 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-amber-400" /> Verified Institute
              </span>
              <span className="text-xs bg-blue-950 text-blue-300 px-3 py-1.5 rounded-md border border-blue-900/50 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-400" /> Ballari, KA
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white text-base font-semibold tracking-wide mb-6">Quick Admissions Links</h4>
            <ul className="space-y-3">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'about', label: 'Why RC Academy' },
                { id: 'courses', label: 'CA Foundation Course' },
                { id: 'facilities', label: 'Hostel & PG Facilities' },
                { id: 'results', label: 'Rank Holders' },
                { id: 'gallery', label: 'Campus Gallery' },
                { id: 'contact', label: 'Admission Form' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="text-sm text-gray-400 hover:text-amber-400 transition-all duration-300 flex items-center space-x-1 group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-blue-500 group-hover:translate-x-1 transition-transform" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info & Address */}
          <div className="space-y-6">
            <h4 className="text-white text-base font-semibold tracking-wide">Ballari Campus Address</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  4th Floor, SS Arcade Building,<br />
                  Above Indian Bank, RT Road,<br />
                  Ballari, Karnataka – 583101
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="tel:+919886997742" className="hover:text-white transition-colors">
                  +91 98869 97742
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:info@ravichandraca.com" className="hover:text-white transition-colors">
                  info@ravichandraca.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Location Pin */}
          <div className="space-y-4">
            <h4 className="text-white text-base font-semibold tracking-wide">Our Location</h4>
            <div className="rounded-xl overflow-hidden shadow-inner border border-blue-900/60 h-36 relative group bg-blue-950">
              {/* Map Thumbnail Placeholder / Embed */}
              <iframe
                title="Ravi Chandra CA Academy Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3846.8669460117467!2d76.9205511!3d15.1517316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb713db093845b5%3A0x6b772c918ee08dfb!2sRT%20Road%2C%20Ballari%2C%20Karnataka%20583101!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500 opacity-80 group-hover:opacity-100"
                allowFullScreen
                loading="lazy"
              ></iframe>
              <button
                onClick={() => handleLinkClick('contact')}
                className="absolute bottom-2 right-2 bg-[#0F52BA]/90 text-white text-[10px] font-bold py-1 px-2.5 rounded backdrop-blur border border-white/15 hover:bg-[#0F52BA] transition-colors flex items-center space-x-1"
              >
                <span>Navigate</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              *Located in the commercial heart of Ballari, above Indian Bank with direct transport accessibility.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-blue-950 text-center sm:flex sm:justify-between sm:text-left text-xs text-gray-500">
          <p>© {currentYear} Ravi Chandra CA Academy. All rights reserved.</p>
          <div className="mt-4 sm:mt-0 flex justify-center space-x-6">
            <button onClick={() => handleLinkClick('contact')} className="hover:text-amber-400 transition-colors">Admission Policy</button>
            <button onClick={() => handleLinkClick('about')} className="hover:text-amber-400 transition-colors">Privacy Council</button>
            <button onClick={() => handleLinkClick('courses')} className="hover:text-amber-400 transition-colors">ICAI Curriculum Disclaimer</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
