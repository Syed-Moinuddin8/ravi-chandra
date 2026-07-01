import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Calendar, Award } from 'lucide-react';
import AcademyLogo from './AcademyLogo';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  openDemoModal: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, openDemoModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Keep track of scroll just for standard elevation effects
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'courses', label: 'Courses' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'results', label: 'Results' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100 py-3'
          : 'bg-white/90 backdrop-blur-md border-b border-gray-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Brand */}
          <div
            id="nav-brand"
            className="flex items-center space-x-2.5 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="text-[#0F52BA] flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shrink-0">
              <AcademyLogo className="w-11 h-11" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-sm sm:text-base md:text-lg font-black tracking-tight uppercase text-[#0F52BA] whitespace-nowrap leading-tight">
                Ravi Chandra
              </span>
              <span className="text-[10px] sm:text-[11px] md:text-xs uppercase tracking-[0.22em] font-extrabold font-mono text-amber-600 whitespace-nowrap mt-0.5 leading-none">
                CA ACADEMY
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-[#0F52BA] font-bold bg-blue-50/50'
                      : 'text-gray-600 hover:text-[#0F52BA] hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-[#0F52BA]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              id="btn-call-navbar"
              href="tel:+919886997742"
              className="flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all duration-300"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>Call +91 98869 97742</span>
            </a>
            <button
              id="btn-demo-navbar"
              onClick={openDemoModal}
              className="bg-[#0F52BA] hover:bg-blue-800 text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-lg hover:shadow-blue-200/50 hover:scale-105 transition-all duration-300 border border-amber-400/30 flex items-center space-x-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Book Free Demo</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              id="btn-mobile-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-gray-700 bg-gray-50 hover:bg-gray-100 transition-all duration-300"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-lg border-b border-gray-100 overflow-hidden shadow-2xl"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-bold border-l-4 border-blue-600'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-blue-700'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                <a
                  id="mobile-call"
                  href="tel:+919886997742"
                  className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl border border-gray-200 text-gray-700 font-medium text-sm hover:bg-gray-50 transition-all duration-300"
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>Call +91 98869 97742</span>
                </a>
                <button
                  id="mobile-demo"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openDemoModal();
                  }}
                  className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-blue-700 text-white font-bold text-sm shadow-md hover:bg-blue-800 transition-all duration-300 border border-amber-400"
                >
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>Book Free Demo</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
