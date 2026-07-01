import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import AboutSection from './components/AboutSection';
import WhyChooseUs from './components/WhyChooseUs';
import CoursesSection from './components/CoursesSection';
import SuccessSupport from './components/SuccessSupport';
import TeachingProcess from './components/TeachingProcess';
import FacultySection from './components/FacultySection';
import ResultsSection from './components/ResultsSection';
import TestimonialsSection from './components/TestimonialsSection';
import GallerySection from './components/GallerySection';
import FAQAccordion from './components/FAQAccordion';
import ContactSection from './components/ContactSection';
import FloatButtons from './components/FloatButtons';
import Newsletter from './components/Newsletter';
import DemoModal from './components/DemoModal';
import FacilitiesSection from './components/FacilitiesSection';
import { Award, ChevronRight, Home } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState<boolean>(false);

  // Scroll to top on page transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentPage]);

  const openDemoModal = () => setIsDemoModalOpen(true);
  const closeDemoModal = () => setIsDemoModalOpen(false);

  // Inner page header component
  const PageHeader = ({ title, subtitle, bgImage }: { title: string; subtitle: string; bgImage?: string }) => {
    return (
      <div id="inner-page-header" className="relative pt-32 pb-16 hero-bg text-white overflow-hidden border-b border-amber-400/25">
        <div className="absolute inset-0 opacity-15">
          <img
            src={bgImage || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop"}
            alt="Academy Background decoration"
            className="w-full h-full object-cover scale-102"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -left-32 -bottom-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-32 -top-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumbs */}
          <div className="flex items-center space-x-2 text-xs text-blue-200 uppercase tracking-widest font-mono font-semibold mb-3">
            <button
              onClick={() => setCurrentPage('home')}
              className="hover:text-amber-400 transition-colors cursor-pointer flex items-center gap-1"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-amber-400 font-bold">{title}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-sans tracking-tight text-white leading-none">
            {title}
          </h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mt-3 leading-relaxed">
            {subtitle}
          </p>

        </div>
      </div>
    );
  };

  // Render core views dynamically based on State-Route
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="animate-fade-in">
            <Hero setCurrentPage={setCurrentPage} openDemoModal={openDemoModal} />
            <TrustSection />
            <AboutSection />
            <TeachingProcess />
            <SuccessSupport openDemoModal={openDemoModal} />
            <FAQAccordion />
          </div>
        );
      
      case 'about':
        return (
          <div className="animate-fade-in">
            <PageHeader
              title="About Us"
              subtitle="Learn about the values, achievements, and unyielding mentor legacy driving CA coaching standards in Ballari."
              bgImage="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
            />
            <AboutSection />
            <FacultySection />
            <WhyChooseUs />
          </div>
        );

      case 'courses':
        return (
          <div className="animate-fade-in">
            <PageHeader
              title="Our Courses"
              subtitle="Exhaustive updated curriculums for CA Foundation, Intermediate, and Final checkpoints aligned with the latest ICAI blueprints."
              bgImage="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop"
            />
            <CoursesSection setCurrentPage={setCurrentPage} openDemoModal={openDemoModal} />
            <TeachingProcess />
            <SuccessSupport openDemoModal={openDemoModal} />
          </div>
        );

      case 'facilities':
        return (
          <div className="animate-fade-in">
            <PageHeader
              title="Facilities"
              subtitle="Explore our air-conditioned digital smart classroom labs and separate PG quarters built walking distance for boys and girls."
              bgImage="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=1200&auto=format&fit=crop"
            />
            <FacilitiesSection openDemoModal={openDemoModal} />
            <WhyChooseUs />
          </div>
        );

      case 'results':
        return (
          <div className="animate-fade-in">
            <PageHeader
              title="Results & Rankers"
              subtitle="WALL OF GLORY: Dedicated to the hard work of our outstanding toppers, All India scores, and certified high-scorers."
              bgImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop"
            />
            <ResultsSection />
            <TestimonialsSection />
          </div>
        );

      case 'gallery':
        return (
          <div className="animate-fade-in">
            <PageHeader
              title="Campus Gallery"
              subtitle="A dynamic visual exhibition of classroom interactions, study loops, awards days, and campus infrastructure."
              bgImage="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop"
            />
            <GallerySection />
          </div>
        );

      case 'contact':
        return (
          <div className="animate-fade-in">
            <PageHeader
              title="Admissions & Contact"
              subtitle="Enroll in our upcoming regular coaching batches. Book individual counselor counseling or visit our physical campus."
              bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
            />
            <ContactSection />
            <FAQAccordion />
          </div>
        );

      default:
        return (
          <div className="text-center py-20">
            <h2 className="text-xl font-bold">Page Not Found</h2>
            <button onClick={() => setCurrentPage('home')} className="mt-4 text-blue-600 underline">Return Home</button>
          </div>
        );
    }
  };

  return (
    <div id="academy-root-layout" className="bg-[#F8FAFC] text-gray-800 font-sans min-h-screen flex flex-col justify-between">
      
      {/* Premium Navigation Header */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        openDemoModal={openDemoModal}
      />

      {/* Primary Dynamic State routed contents */}
      <main className="flex-grow">
        {renderPageContent()}
      </main>

      {/* Elegant CTA Newsletter */}
      <Newsletter />

      {/* Sophisticated University style footer */}
      <Footer setCurrentPage={setCurrentPage} />

      {/* Floating Call & Chat Action Center */}
      <FloatButtons />

      {/* Demo Booking Ticket Maker Modal */}
      <DemoModal isOpen={isDemoModalOpen} onClose={closeDemoModal} />

    </div>
  );
}
