import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from '../components/GlassCard';
import { AnimatedCheck } from '../components/Loaders';
import { Calendar as CalendarIcon, Clock, ChevronRight, FileText, Download, X } from 'lucide-react';
import { useToast } from '../components/Toast';

export function PatientDashboard() {
  const { showToast } = useToast();
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [calendarOffset, setCalendarOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState<number | null>(3); // 3 is initially active

  const [appointments, setAppointments] = useState([
    { id: 1, doctor: "Dr. Sarah Jenkins", spec: "Cardiology", date: "Today", time: "10:30 AM", status: "upcoming" },
    { id: 2, doctor: "Dr. Michael Chen", spec: "General Practice", date: "Oct 12", time: "02:15 PM", status: "completed" },
  ]);

  const history = [
    { id: 1, date: "Sep 15, 2023", title: "General Blood Test", doc: "Lab Results.pdf" },
    { id: 2, date: "Aug 02, 2023", title: "Prescription Renewal", doc: "Amoxicillin.pdf" },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 pb-20">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} 
            className="text-4xl font-display font-bold text-slate-800 mb-2"
          >
            Welcome back, <span className="text-indigo-600">Alexander</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg"
          >
            Your health overview is looking great today.
          </motion.p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => setShowBookingModal(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-indigo-600/30 font-medium flex items-center gap-2 hover:bg-indigo-700 transition-colors"
        >
          <CalendarIcon className="w-5 h-5" /> Book Appointment
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Appointments Section */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-display font-bold text-slate-700 flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-500" /> Upcoming & Past Appointments
          </h2>
          
          <div className="grid gap-4">
            {appointments.map((apt, i) => (
              <GlassCard key={apt.id} delay={i * 0.1} hoverScale className="p-5 flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center border shadow-sm ${apt.status === 'upcoming' ? 'bg-indigo-50 border-indigo-100 text-indigo-600' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <span className="text-xs font-bold uppercase">{apt.date.split(' ')[0]}</span>
                    <span className="text-lg font-bold leading-none mt-1">{apt.date.split(' ')[1] || apt.date}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg group-hover:text-indigo-600 transition-colors">{apt.doctor}</h3>
                    <p className="text-slate-500 text-sm">{apt.spec} • {apt.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {apt.status === 'completed' ? (
                    <AnimatedCheck />
                  ) : (
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-wider">
                      Upcoming
                    </span>
                  )}
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Interactive Calendar Mockup */}
          <GlassCard delay={0.3} className="p-6 mt-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display font-bold text-lg text-slate-800">Quick Availability</h3>
              <div className="flex gap-2">
                <button onClick={() => setCalendarOffset(prev => prev - 1)} className="w-8 h-8 rounded-lg bg-white/50 border flex items-center justify-center hover:bg-white transition-colors">{'<'}</button>
                <button onClick={() => setCalendarOffset(prev => prev + 1)} className="w-8 h-8 rounded-lg bg-white/50 border flex items-center justify-center hover:bg-white transition-colors">{'>'}</button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center">
              {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(d => (
                <div key={d} className="text-xs font-bold text-slate-400 mb-2">{d}</div>
              ))}
              {Array.from({length: 14}).map((_, i) => (
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  key={i} 
                  onClick={() => setSelectedDay(i)}
                  className={`aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-colors ${
                    selectedDay === i ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/40' : 
                    i % 4 === 0 ? 'bg-white/60 text-slate-400 cursor-not-allowed' : 'bg-white hover:border-indigo-300 border border-transparent text-slate-700'
                  }`}
                >
                  {i + 12 + (calendarOffset * 14)}
                </motion.button>
              ))}
            </div>
          </GlassCard>

        </div>

        {/* Medical History Sidebar */}
        <div className="space-y-6">
          <h2 className="text-xl font-display font-bold text-slate-700 flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-500" /> Medical History
          </h2>
          <GlassCard delay={0.2} className="p-6 relative">
            <div className="absolute left-[39px] top-8 bottom-8 w-px bg-slate-200" />
            
            <div className="space-y-6">
              {history.map((record, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  key={record.id} 
                  className="relative pl-12 group"
                >
                  <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white shadow-sm ring-1 ring-slate-100" />
                  <p className="text-xs font-bold text-emerald-600 mb-1">{record.date}</p>
                  <h4 className="font-medium text-slate-800 mb-2">{record.title}</h4>
                  <button onClick={() => {
                    showToast(`Downloading ${record.doc}...`, 'info');
                    setTimeout(() => showToast(`Successfully downloaded ${record.doc}`, 'success'), 1500);
                  }} className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg text-sm text-slate-600 border border-slate-100 hover:border-indigo-200 hover:text-indigo-600 transition-colors shadow-sm group-hover:shadow group-hover:scale-[1.02] active:scale-[0.98]">
                    <Download className="w-4 h-4 text-indigo-400" />
                    {record.doc}
                  </button>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

      </div>

      <AnimatePresence>
        {showBookingModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setShowBookingModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white/90 backdrop-blur-xl border border-white rounded-3xl shadow-2xl p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-display font-bold text-slate-800">Book Appointment</h2>
                <button onClick={() => setShowBookingModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={(e) => {
                e.preventDefault();
                setAppointments(prev => [{
                  id: Date.now(),
                  doctor: "Dr. Emily Wong",
                  spec: "Dermatology",
                  date: "Nov 15",
                  time: "10:00 AM",
                  status: "upcoming"
                }, ...prev]);
                setShowBookingModal(false);
                showToast('Appointment booked successfully!');
              }} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Select Doctor</label>
                  <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
                    <option>Dr. Emily Wong (Dermatology)</option>
                    <option>Dr. Michael Chen (General)</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                    <input type="date" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
                    <input type="time" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" required />
                  </div>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-colors mt-4">
                  Confirm Booking
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
