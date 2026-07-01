import { useState, FormEvent } from 'react';
import { X, Calendar, User, Phone, CheckCircle2, ShieldCheck, Sparkles, Download, MessageSquare } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [stream, setStream] = useState('PUC-II Commerce');
  const [date, setDate] = useState('2026-07-15');
  const [isBooked, setIsBooked] = useState(false);

  if (!isOpen) return null;

  const handleBookDemo = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) {
      alert('Please fill out all fields.');
      return;
    }

    // Record the booking in local storage
    const savedBookings = localStorage.getItem('rc_academy_demo_bookings') || '[]';
    let bookings = [];
    try {
      bookings = JSON.parse(savedBookings);
    } catch (err) {
      console.error(err);
    }

    const newBooking = {
      id: 'demo_' + Date.now(),
      name,
      mobile,
      stream,
      date,
      bookedAt: new Date().toLocaleString(),
    };

    bookings.push(newBooking);
    localStorage.setItem('rc_academy_demo_bookings', JSON.stringify(bookings));

    setIsBooked(true);
  };

  const handleClose = () => {
    setIsBooked(false);
    setName('');
    setMobile('');
    onClose();
  };

  return (
    <div id="demo-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay with blur */}
      <div className="absolute inset-0 bg-blue-950/40 backdrop-blur-md" onClick={handleClose} />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 max-w-md w-full overflow-hidden z-10 animate-fade-in p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          id="btn-close-modal"
          onClick={handleClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isBooked ? (
          /* SUCCESS SCREEN */
          <div className="text-center py-6 space-y-5 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-500 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-blue-950 font-sans">Demo Class Reserved!</h3>
              <p className="text-xs text-gray-500 leading-relaxed px-2">
                Congratulations! A seat has been provisionally locked for <b>{name}</b> for the Free Demo sessions on <b>{new Date(date).toLocaleDateString(undefined, {month: 'long', day: 'numeric', year: 'numeric'})}</b>.
              </p>
            </div>

            {/* Generated pass mock ticket */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-gray-100 border-dashed text-left space-y-2 relative">
              <div className="absolute right-3 top-3"><Sparkles className="w-4 h-4 text-amber-500" /></div>
              <span className="text-[9px] font-mono tracking-widest text-blue-600 uppercase font-bold block">Admissions Pass Ticket</span>
              <div className="text-xs text-gray-600 space-y-1">
                <div><b>Candidate:</b> {name}</div>
                <div><b>Primary Phone:</b> {mobile}</div>
                <div><b>Selected Stream:</b> {stream}</div>
                <div><b>Lobby Venue:</b> 4th Floor, SS Arcade, Ballari</div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-4">
              <button
                id="btn-download-pass"
                onClick={() => {
                  alert('Your Admission Entry Pass PDF is being compiled and downloaded!');
                  handleClose();
                }}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-3 rounded-full shadow transition-colors border border-amber-400 flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Admission Pass</span>
              </button>
              <a
                id="modal-wa-ping"
                href={`https://wa.me/919886997742?text=Hi%20RC%20Academy%2C%20I%20have%20booked%20a%20free%20demo%20for%20${encodeURIComponent(name)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full border border-gray-200 text-gray-600 hover:bg-gray-50 font-semibold text-xs py-3 rounded-full flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
                <span>Confirm on WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-1 text-[10px] text-gray-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Seat guaranteed. Our counselor will call shortly.</span>
            </div>
          </div>
        ) : (
          /* FORM SCREEN */
          <div className="space-y-5">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest text-amber-600 uppercase">3-Day trial access</span>
              <h3 className="text-xl font-bold text-blue-950 font-sans tracking-tight">Book a Free Classroom Demo</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Experience Ravi Chandra sir’s legendary concept-based coaching yourself before paying tuition. Sign up for 3 free trial days.
              </p>
            </div>

            <form onSubmit={handleBookDemo} className="space-y-4 pt-2">
              {/* Name */}
              <div>
                <label htmlFor="demo-name" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1">Student Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="demo-name"
                    type="text"
                    required
                    placeholder="Enter candidate name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-xs outline-none transition-all"
                  />
                </div>
              </div>

              {/* Mobile Phone */}
              <div>
                <label htmlFor="demo-mobile" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1">WhatsApp Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="demo-mobile"
                    type="tel"
                    required
                    placeholder="10 digit number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-xs outline-none transition-all"
                  />
                </div>
              </div>

              {/* Academic stream */}
              <div>
                <label htmlFor="demo-stream" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1">Your Stream</label>
                <select
                  id="demo-stream"
                  value={stream}
                  onChange={(e) => setStream(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-xs outline-none cursor-pointer transition-all"
                >
                  <option value="PUC-II Commerce">PUC-II Commerce</option>
                  <option value="PUC-II Science (10+2)">PUC-II Science (10+2)</option>
                  <option value="Graduate (B.Com/BBA)">Graduate (B.Com/BBA)</option>
                  <option value="CA Foundation Repeater">CA Foundation Repeater</option>
                </select>
              </div>

              {/* Date */}
              <div>
                <label htmlFor="demo-date" className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1">Preferred Commencement Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    id="demo-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-50 bg-white text-gray-800 text-xs outline-none cursor-pointer transition-all"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  id="btn-modal-submit"
                  type="submit"
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-3.5 rounded-xl shadow-lg hover:shadow-blue-200 transition-all border border-amber-400 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <span>Reserve Free Trial Seats</span>
                </button>
              </div>

              <span className="text-[10px] text-gray-400 text-center block leading-relaxed px-2">
                *We offer zero obligations. Access code credentials and printed notebooks will be issued free in the classroom.
              </span>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
