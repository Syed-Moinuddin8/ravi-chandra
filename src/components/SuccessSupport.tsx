import { ShieldAlert, CheckCircle, Award, HeartHandshake, FileText, Sparkles } from 'lucide-react';

interface SuccessSupportProps {
  openDemoModal: () => void;
}

export default function SuccessSupport({ openDemoModal }: SuccessSupportProps) {
  const guarantees = [
    {
      icon: <Sparkles className="w-5 h-5 text-amber-500" />,
      title: 'Zero Repeat Tuitions',
      desc: 'If you fail to clear, pay zero additional coaching or registration fees. Simply join the next regular scheduled batch.'
    },
    {
      icon: <Award className="w-5 h-5 text-amber-500" />,
      title: 'Updated Notes Access',
      desc: 'Receive all newly amended printed books, ICAI mock papers, and revised worksheet modules completely free.'
    },
    {
      icon: <FileText className="w-5 h-5 text-amber-500" />,
      title: 'Mock Exam Evaluations',
      desc: 'Your mock answer sheets will be checked and graded with 1-on-1 counselor advice, just like regular students.'
    },
  ];

  return (
    <section id="success-support-section" className="py-24 bg-[#0F52BA] text-white relative overflow-hidden">
      {/* Decorative ambient glowing grids */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      <div className="absolute -left-32 -bottom-32 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-32 -top-32 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Vision Statement */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span className="text-xs uppercase tracking-widest text-amber-300 font-bold font-mono">Our Lifetime Commitment</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-sans tracking-tight leading-none">
              We Teach Until<br />
              <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">You Succeed</span>
            </h2>

            <p className="text-blue-100 text-base sm:text-lg leading-relaxed max-w-2xl">
              At Ravi Chandra CA Academy, we do not view students as simple registration receipts. We are partners in your career. If for any reason you do not clear the CA Foundation exam on your first attempt, you are welcome to continue attending full classroom coaching without paying any additional tuition fees.
            </p>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm max-w-xl">
              <span className="text-xs uppercase tracking-widest text-amber-400 font-mono font-bold block mb-1">Our Code of Trust</span>
              <p className="text-xs text-blue-200 leading-relaxed">
                "No repeated charges, no hidden terms. We stand behind our instruction and support our CA aspirants until they can confidently write "Chartered Accountant" beside their names."
              </p>
            </div>

            {/* List of protections */}
            <div className="space-y-4 pt-4">
              {guarantees.map((item, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="mt-1 bg-white/10 p-1.5 rounded-lg shrink-0 h-8 w-8 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.title}</h4>
                    <p className="text-xs text-blue-200 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <button
                onClick={openDemoModal}
                className="bg-amber-400 hover:bg-amber-500 text-blue-950 font-bold px-8 py-3.5 rounded-full shadow-xl transition-all duration-300 hover:scale-105 border border-amber-300 flex items-center space-x-2"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Experience Our Commitment</span>
              </button>
            </div>

          </div>

          {/* Right Column: Premium Celebration Photo Framing */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-[32px] overflow-hidden border-4 border-white/20 shadow-2xl bg-blue-950">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop"
                alt="Students celebrating success"
                className="w-full object-cover aspect-[4/3] opacity-90 select-none scale-102 hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-transparent to-transparent" />
              
              {/* Overlay banner */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-blue-950/95 backdrop-blur border border-white/10 text-center">
                <div className="text-amber-400 text-lg font-mono font-bold">Passing Rate: 75%+</div>
                <div className="text-[10px] text-gray-300 uppercase tracking-widest font-semibold mt-1">RC Academy VS. 25% National Average</div>
              </div>
            </div>

            {/* Decorative shapes */}
            <div className="absolute -top-6 -left-6 w-12 h-12 border-t-4 border-l-4 border-amber-400 rounded-tl-xl pointer-events-none" />
            <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-4 border-r-4 border-amber-400 rounded-br-xl pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
