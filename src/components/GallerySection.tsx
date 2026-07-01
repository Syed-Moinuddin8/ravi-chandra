import { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { ZoomIn, Sparkles, Filter } from 'lucide-react';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'campus' | 'classroom' | 'students' | 'events'>('all');

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const filters = [
    { id: 'all', label: 'All Photos' },
    { id: 'campus', label: 'Our Campus' },
    { id: 'classroom', label: 'Modern Classrooms' },
    { id: 'students', label: 'Student Life' },
    { id: 'events', label: 'Academy Events' },
  ];

  return (
    <section id="gallery-section" className="py-24 bg-white relative">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-blue-50/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-700 font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            A Glimpse into Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            Our Campus & Student Life Gallery
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            Take a digital tour around our elite study labs, safe residential PG hostels, digital classrooms, and proud event stages.
          </p>
        </div>

        {/* Filter Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 border-b border-gray-100 pb-6 max-w-2xl mx-auto">
          <Filter className="w-4 h-4 text-blue-500 mr-2 hidden sm:block" />
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id as any)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeFilter === f.id
                  ? 'bg-blue-700 text-white shadow-md shadow-blue-700/25 border border-blue-600'
                  : 'bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Beautiful Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group relative flex flex-col h-full"
            >
              {/* Image Frame */}
              <div className="relative overflow-hidden aspect-[4/3] bg-gray-50 shrink-0">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-blue-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Corner Category Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md border border-gray-100 text-blue-700 text-[10px] font-black uppercase font-mono px-3 py-1 rounded-full shadow">
                  {item.category}
                </div>

                {/* Zoom Icon overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-12 h-12 rounded-full bg-amber-400 text-blue-950 flex items-center justify-center shadow-lg border border-amber-300 transform scale-75 group-hover:scale-100 transition-transform duration-500">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Title & Description details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-bold text-blue-950 font-sans group-hover:text-blue-700 transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mt-2.5">
                    {item.description}
                  </p>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-50 flex items-center space-x-1.5 text-[9px] font-mono tracking-wider text-amber-600 font-bold uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>RC Academy Ballari Campus</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
