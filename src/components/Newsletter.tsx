import { useState, FormEvent } from 'react';
import { Mail, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 5000);
  };

  return (
    <section id="newsletter-section" className="py-16 bg-[#F8FAFC] border-t border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-amber-600 uppercase font-mono block">Keep Up With ICAI Amendments</span>
          <h3 className="text-xl sm:text-2xl font-bold font-sans text-blue-950 tracking-tight">
            Subscribe for Crucial CA Exam Alerts & Materials
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
            No spam. Receive updated study plans, CA registration guidelines, mock evaluation reminders, and regulatory ICAI circulars directly in your inbox.
          </p>

          {isSubscribed ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs flex items-center justify-center gap-2 max-w-md mx-auto">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span><b>Awesome!</b> You have successfully joined our list. We’ve sent a complimentary 30-day study roadmap planner.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-xs outline-none transition-all"
                />
              </div>
              <button
                id="btn-newsletter-subscribe"
                type="submit"
                className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-6 py-3 rounded-xl shadow border border-amber-400 flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Subscribe Now</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </form>
          )}

          <span className="text-[10px] text-gray-400 block pt-1.5">
            *Join 2,400+ active CA aspirants subscribed globally. Opt-out anytime.
          </span>
        </div>

      </div>
    </section>
  );
}
