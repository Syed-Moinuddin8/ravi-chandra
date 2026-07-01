import { useState, useEffect, FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Database, Trash2, ShieldCheck, HeartHandshake, Eye } from 'lucide-react';
import { Enquiry } from '../types';

export default function ContactSection() {
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [qualification, setQualification] = useState('PUC-II / 10+2 Science');
  const [preferredBatch, setPreferredBatch] = useState('Morning Batch (7:00 AM - 12:30 PM)');
  const [message, setMessage] = useState('');

  const [submittedEnquiries, setSubmittedEnquiries] = useState<Enquiry[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  // Load enquiries from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('rc_academy_enquiries');
    if (saved) {
      try {
        setSubmittedEnquiries(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading enquiries', e);
      }
    }
  }, []);

  // Submit handler
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!studentName || !phone) {
      alert('Please fill out Name and Phone fields.');
      return;
    }

    const newEnquiry: Enquiry = {
      id: 'enq_' + Date.now(),
      studentName,
      phone,
      email: email || 'N/A',
      qualification,
      preferredBatch,
      message: message || 'N/A',
      submittedAt: new Date().toLocaleString(),
      status: 'pending'
    };

    const updated = [newEnquiry, ...submittedEnquiries];
    setSubmittedEnquiries(updated);
    localStorage.setItem('rc_academy_enquiries', JSON.stringify(updated));

    // Clear form
    setStudentName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setIsSuccess(true);

    // Auto clear success badge in 5s
    setTimeout(() => setIsSuccess(false), 5000);
  };

  // Delete enquiry
  const handleDeleteEnquiry = (id: string) => {
    const filtered = submittedEnquiries.filter(e => e.id !== id);
    setSubmittedEnquiries(filtered);
    localStorage.setItem('rc_academy_enquiries', JSON.stringify(filtered));
  };

  // Change enquiry status
  const handleToggleStatus = (id: string) => {
    const updated = submittedEnquiries.map(enq => {
      if (enq.id === id) {
        const nextStatus: 'pending' | 'contacted' | 'admitted' = 
          enq.status === 'pending' ? 'contacted' : enq.status === 'contacted' ? 'admitted' : 'pending';
        return { ...enq, status: nextStatus };
      }
      return enq;
    });
    setSubmittedEnquiries(updated);
    localStorage.setItem('rc_academy_enquiries', JSON.stringify(updated));
  };

  return (
    <section id="contact-us-section" className="py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/35 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-700 font-bold font-mono bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100/80">
            Admissions Enrollment
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 font-sans tracking-tight mt-4">
            Get in Touch With Our CA Advisors
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-3">
            Submit your educational credentials, pick a preferred batch schedule, and download the full curriculum. Start your journey with direct mentor backing.
          </p>
        </div>

        {/* Major Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Coordinates & Map */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            
            <div className="bg-gradient-to-br from-[#0F52BA] to-[#0A1D37] text-white p-8 rounded-3xl shadow-xl relative overflow-hidden border border-amber-400/20">
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
              <h3 className="text-xl font-extrabold text-white font-sans tracking-tight mb-6">
                RC Academy Headquarters
              </h3>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="leading-relaxed text-blue-100">
                    <span className="font-bold text-white block">Campus Address:</span>
                    4th Floor, SS Arcade Building,<br />
                    Above Indian Bank, RT Road,<br />
                    Ballari, Karnataka – 583101
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0" />
                  <div className="text-blue-100">
                    <span className="font-bold text-white block">Contact Support Desk:</span>
                    <a href="tel:+919886997742" className="hover:text-amber-400 transition-colors font-mono font-bold text-base">
                      +91 98869 97742
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-amber-400 shrink-0" />
                  <div className="text-blue-100">
                    <span className="font-bold text-white block">Official Email Address:</span>
                    <a href="mailto:info@ravichandraca.com" className="hover:text-amber-400 transition-colors">
                      info@ravichandraca.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0" />
                  <div className="text-blue-100">
                    <span className="font-bold text-white block">Office Hours:</span>
                    Monday to Saturday — 6:30 AM to 8:30 PM
                  </div>
                </div>
              </div>

              {/* Directly dial counselors buttons */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  id="contact-whatsapp"
                  href="https://wa.me/919886997742"
                  className="bg-[#25D366] hover:bg-[#20ba56] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-all flex items-center space-x-1.5 shadow"
                >
                  <MessageSquare className="w-4 h-4 fill-white text-[#25D366]" />
                  <span>WhatsApp Chat</span>
                </a>
                <a
                  id="contact-phone"
                  href="tel:+919886997742"
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2.5 rounded-full border border-white/20 transition-all flex items-center space-x-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Call Admissions</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map Frame */}
            <div className="rounded-3xl overflow-hidden shadow-md border border-gray-100 h-64 bg-gray-50 relative group">
              <iframe
                title="Google Map Location Ravi Chandra CA Academy Ballari"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3846.8669460117467!2d76.9205511!3d15.1517316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb713db093845b5%3A0x6b772c918ee08dfb!2sRT%20Road%2C%20Ballari%2C%20Karnataka%20583101!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale group-hover:grayscale-0 transition-all duration-500"
                allowFullScreen
                loading="lazy"
              />
            </div>

          </div>

          {/* Right Column: Admission Form */}
          <div className="lg:col-span-7 bg-gradient-to-br from-white to-[#F8FAFC] border border-gray-100 rounded-[32px] p-8 sm:p-10 shadow-lg relative">
            <h3 className="text-xl font-bold text-blue-950 font-sans tracking-tight mb-2">
              Admission & Enquiry Form
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-6">
              Complete the details below. Our academic counselors will respond via Call & WhatsApp within 2 hours with syllabus and fee structures.
            </p>

            {isSuccess && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 flex items-center gap-3 animate-fade-in">
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                <div className="text-xs sm:text-sm">
                  <span className="font-bold">Enquiry Registered successfully!</span> Our counselors are reviewing your schedule and will contact you shortly.
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Row 1: Student Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="student-name" className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                    Student Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-sm outline-none transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="student-phone" className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                    Mobile Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="student-phone"
                    type="tel"
                    required
                    placeholder="Enter 10-digit number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-sm outline-none transition-all"
                  />
                </div>
              </div>

              {/* Row 2: Email */}
              <div>
                <label htmlFor="student-email" className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                  Email Address
                </label>
                <input
                  id="student-email"
                  type="email"
                  placeholder="name@example.com (optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-sm outline-none transition-all"
                />
              </div>

              {/* Row 3: Qualification */}
              <div>
                <label htmlFor="student-qual" className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                  Your Current Educational Qualification
                </label>
                <select
                  id="student-qual"
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-sm outline-none cursor-pointer transition-all"
                >
                  <option value="PUC-II / 10+2 Science">PUC-II / 10+2 Science Stream</option>
                  <option value="PUC-II / 10+2 Commerce">PUC-II / 10+2 Commerce Stream</option>
                  <option value="PUC-II / 10+2 Arts / Vocational">PUC-II / 10+2 Arts or Vocational</option>
                  <option value="Pursuing Graduation (B.Com/BBA/BSc)">Pursuing Graduation (B.Com/BBA/BSc)</option>
                  <option value="Direct Entry (Graduate/Post-Graduate)">Direct Entry (Graduate/Post-Graduate)</option>
                  <option value="CA Foundation Repeater aspirant">CA Foundation Repeater aspirant</option>
                </select>
              </div>

              {/* Row 4: Preferred Batch */}
              <div>
                <label htmlFor="student-batch" className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                  Preferred Classroom Coaching Batch
                </label>
                <select
                  id="student-batch"
                  value={preferredBatch}
                  onChange={(e) => setPreferredBatch(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-sm outline-none cursor-pointer transition-all"
                >
                  <option value="Morning Batch (7:00 AM - 12:30 PM)">Morning Batch (7:00 AM - 12:30 PM)</option>
                  <option value="Evening Batch (1:30 PM - 7:00 PM)">Evening Batch (1:30 PM - 7:00 PM)</option>
                  <option value="Weekend Intensive Batch">Weekend Intensive Batch (Commerce graduates)</option>
                  <option value="Repeater Remedial Batch">Repeater Remedial Batch (Exam focus)</option>
                </select>
              </div>

              {/* Row 5: Message */}
              <div>
                <label htmlFor="student-message" className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                  Enquiry Message or Specific Goals
                </label>
                <textarea
                  id="student-message"
                  rows={4}
                  placeholder="Specify if you require separate boys/girls hostel facilities, commerce tutorials, or fee installments structure..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-sm outline-none transition-all resize-none"
                />
              </div>

              {/* Action row */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center">
                <button
                  id="btn-form-submit"
                  type="submit"
                  className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-blue-200 transition-all duration-300 text-sm flex items-center justify-center space-x-2 border border-amber-400 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>Submit Admission Enquiry</span>
                </button>
                <button
                  id="btn-view-submissions-trigger"
                  type="button"
                  onClick={() => setShowAdminPanel(!showAdminPanel)}
                  className="text-xs text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1.5 transition-all mt-2 sm:mt-0 cursor-pointer"
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>{showAdminPanel ? 'Hide Submitted Logs' : 'Inspect Submitted Enquiries (Demo Mode)'}</span>
                </button>
              </div>

            </form>

            {/* Simulated Admin Portal view (Durable localstorage tracker) */}
            {showAdminPanel && (
              <div className="mt-8 p-6 rounded-2xl bg-gray-50 border border-gray-200 animate-fade-in">
                <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-2">
                  <div className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-blue-700" />
                    <span className="text-xs font-extrabold text-blue-900 uppercase tracking-wider">Demo Enquiries Database ({submittedEnquiries.length})</span>
                  </div>
                  <span className="text-[9px] font-mono font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">Admin Sandbox</span>
                </div>

                {submittedEnquiries.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-4">No enquiries submitted yet in this browser session. Try submitting one above!</p>
                ) : (
                  <div className="space-y-3.5 max-h-72 overflow-y-auto">
                    {submittedEnquiries.map((enq) => (
                      <div key={enq.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-xs text-gray-600 space-y-1.5 relative">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-blue-950 text-sm">{enq.studentName}</span>
                          <button
                            id={`delete-enq-${enq.id}`}
                            onClick={() => handleDeleteEnquiry(enq.id)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded"
                            title="Delete submission"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                          <div><b className="text-gray-400">Phone:</b> <a href={`tel:${enq.phone}`} className="text-blue-600 hover:underline">{enq.phone}</a></div>
                          <div><b className="text-gray-400">Email:</b> {enq.email}</div>
                          <div><b className="text-gray-400">Qualification:</b> {enq.qualification}</div>
                          <div><b className="text-gray-400">Batch:</b> {enq.preferredBatch}</div>
                        </div>
                        <div className="p-2 rounded bg-gray-50 text-[11px] leading-relaxed"><b className="text-gray-400">Message:</b> {enq.message}</div>
                        <div className="flex justify-between items-center text-[10px] text-gray-400 pt-1.5 border-t border-gray-50">
                          <span>Submitted: {enq.submittedAt}</span>
                          <button
                            id={`status-enq-${enq.id}`}
                            onClick={() => handleToggleStatus(enq.id)}
                            className={`px-2 py-0.5 rounded font-bold uppercase text-[9px] transition-colors ${
                              enq.status === 'pending'
                                ? 'bg-amber-100 text-amber-800'
                                : enq.status === 'contacted'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            Status: {enq.status}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

        {/* trust indicator logo footer */}
        <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-700" />
            <div className="text-left">
              <h5 className="text-xs font-bold text-blue-950 uppercase">GDPR Compliance & Security policy</h5>
              <p className="text-[11px] text-gray-400 mt-0.5">We maintain high encryption. Your phone numbers are strictly used for direct counselors calls.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <HeartHandshake className="w-8 h-8 text-amber-500" />
            <div className="text-left">
              <h5 className="text-xs font-bold text-blue-950 uppercase">Zero-Cost Career Mentoring</h5>
              <p className="text-[11px] text-gray-400 mt-0.5">RC Academy is committed to academic charity. Guidance calls are 100% free with zero coercion.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
