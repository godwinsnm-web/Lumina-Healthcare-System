import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from '../components/GlassCard';
import { Users, AlertCircle, CheckCircle2, Pill, Stethoscope, Video, X, Mic, MicOff, Camera, CameraOff, PhoneOff } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '../components/Toast';

export function DoctorPortal() {
  const { showToast } = useToast();
  const [activePatient, setActivePatient] = useState(1);
  const [showTelehealth, setShowTelehealth] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [medication, setMedication] = useState("Lisinopril");
  const [dosage, setDosage] = useState("10mg");
  const [instructions, setInstructions] = useState("Take 1 tablet daily in the morning");

  const [queue, setQueue] = useState([
    { id: 1, name: "Marcus Johnson", age: 43, time: "10:30 AM", purpose: "Hypertension Follow-up", status: "current" },
    { id: 2, name: "Elena Rivers", age: 28, time: "11:00 AM", purpose: "Migraine Consultation", status: "waiting" },
    { id: 3, name: "David Smith", age: 55, time: "11:30 AM", purpose: "Annual Physical", status: "waiting" },
  ]);

  const currentPatientData = queue.find(q => q.id === activePatient) || queue[0];
  const initials = currentPatientData.name.split(' ').map(n => n[0]).join('');

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 pb-20">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} 
            className="text-4xl font-display font-bold text-slate-800 mb-2"
          >
            Clinic Overview, <span className="text-indigo-600">Dr. Jenkins</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg"
          >
            You have <strong className="text-slate-700">8</strong> patients remaining today.
          </motion.p>
        </div>
        <div className="flex gap-3">
          <motion.button onClick={() => setShowTelehealth(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-white text-slate-700 px-4 py-2 rounded-xl shadow-sm border border-slate-200 font-medium flex items-center gap-2 hover:bg-slate-50">
            <Video className="w-4 h-4 text-indigo-500" /> Start Telehealth
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Real-time Queue */}
        <div className="lg:col-span-4 space-y-6">
          <h2 className="text-xl font-display font-bold text-slate-700 flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-500" /> Live Queue
          </h2>
          
          <div className="space-y-4">
            {queue.map((patient, i) => (
              <GlassCard 
                key={patient.id} 
                delay={i * 0.1}
                hoverScale
                className={`p-4 cursor-pointer transition-all ${activePatient === patient.id ? 'ring-2 ring-indigo-500 scale-[1.02] shadow-indigo-100' : ''} ${patient.status === 'completed' ? 'opacity-50 grayscale' : ''}`}
              >
                <div onClick={() => setActivePatient(patient.id)}>
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-bold px-2 py-1 rounded-md uppercase ${patient.status === 'current' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>
                      {patient.time} • {patient.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg">{patient.name}</h3>
                  <p className="text-slate-500 text-sm flex items-center gap-1 mt-1">
                    <Stethoscope className="w-3 h-3" /> {patient.purpose}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* E-Prescription & Active Patient View */}
        <div className="lg:col-span-8 space-y-6">
           <h2 className="text-xl font-display font-bold text-slate-700 flex items-center gap-2">
            <Pill className="w-5 h-5 text-emerald-500" /> Active Session & E-Prescription
          </h2>
          
          <GlassCard delay={0.2} className="p-8 flex flex-col h-[500px]">
            <div className="flex justify-between items-start border-b border-slate-200/60 pb-6 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-display font-bold text-2xl border-2 border-white shadow-sm">
                  {initials}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">{currentPatientData.name}</h2>
                  <p className="text-slate-500">{currentPatientData.age} yrs • Male • BP: 140/90</p>
                </div>
              </div>
              <button onClick={() => {
                const currentIdx = queue.findIndex(q => q.id === activePatient);
                if (currentIdx !== -1) {
                  const newQueue = [...queue];
                  newQueue[currentIdx] = { ...newQueue[currentIdx], status: 'completed' };
                  const nextWaiting = newQueue.find(p => p.status === 'waiting');
                  if (nextWaiting) {
                    nextWaiting.status = 'current';
                    setActivePatient(nextWaiting.id);
                  }
                  setQueue(newQueue);
                }
                setMedication("");
                setDosage("");
                setInstructions("");
                showToast('Session completed successfully!', 'success');
              }} className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-xl transition-colors font-medium shadow-lg shadow-emerald-500/20">
                Complete Session
              </button>
            </div>

            {/* E-Prescription Module Prototype */}
            <div className="flex-1 space-y-6">
              <h3 className="font-semibold text-slate-700 flex items-center gap-2"><Pill className="w-4 h-4 text-indigo-500" /> Write Prescription</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Search medication..." className="bg-white/60 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" value={medication} onChange={(e) => setMedication(e.target.value)} />
                <input type="text" placeholder="Dosage (e.g. 10mg)" className="bg-white/60 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" value={dosage} onChange={(e) => setDosage(e.target.value)} />
              </div>
              
              <input type="text" placeholder="Frequency & Instructions" className="w-full bg-white/60 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" value={instructions} onChange={(e) => setInstructions(e.target.value)} />

              {/* Drug Interaction Warning */}
              <AnimatePresence>
                {medication.toLowerCase().includes('lisinopril') && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }} exit={{ opacity: 0, y: 10, height: 0 }}
                    className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex gap-3 items-start overflow-hidden"
                  >
                    <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-rose-700 text-sm">Interaction Warning</h4>
                      <p className="text-rose-600/80 text-sm mt-1">Patient is currently taking <strong className="font-semibold">Ibuprofen</strong> (self-reported). Co-administration with Lisinopril may reduce antihypertensive effect and increase risk of renal impairment.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-4 mt-auto">
                <button onClick={() => {
                  showToast('Prescription signed and sent to pharmacy.', 'success');
                  setMedication("");
                  setDosage("");
                  setInstructions("");
                }} className="w-full bg-indigo-600 text-white py-3 rounded-xl shadow-lg shadow-indigo-600/20 font-medium hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5" /> Sign & Send to Pharmacy
                </button>
              </div>
            </div>

          </GlassCard>
        </div>

      </div>

      <AnimatePresence>
        {showTelehealth && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
              onClick={() => setShowTelehealth(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[70vh]"
            >
              <div className="flex justify-between items-center p-4 bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-white font-medium">Telehealth Session - {queue.find(q => q.id === activePatient)?.name}</span>
                </div>
              </div>
              <div className="flex-1 relative bg-slate-800 flex items-center justify-center">
                {/* Main Video Feed (Patient) */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Video className="w-24 h-24 text-slate-600/50" />
                  <span className="absolute bottom-4 left-4 bg-slate-900/60 text-white px-3 py-1 rounded-lg text-sm backdrop-blur-sm">{queue.find(q => q.id === activePatient)?.name}</span>
                </div>
                {/* PiP Video Feed (Doctor) */}
                <div className="absolute top-4 right-4 w-48 h-32 bg-slate-700 rounded-xl overflow-hidden border-2 border-slate-600 shadow-xl flex items-center justify-center">
                  {isVideoOff ? <CameraOff className="w-8 h-8 text-slate-500" /> : <Video className="w-8 h-8 text-slate-400" />}
                  <span className="absolute bottom-2 left-2 bg-slate-900/60 text-white px-2 py-0.5 rounded text-xs backdrop-blur-sm">You</span>
                </div>
              </div>
              <div className="p-6 bg-slate-900 flex justify-center gap-4">
                <button 
                  onClick={() => setIsMuted(!isMuted)} 
                  className={`p-4 rounded-full transition-colors ${isMuted ? 'bg-rose-500 text-white' : 'bg-slate-700 text-white hover:bg-slate-600'}`}
                >
                  {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </button>
                <button 
                  onClick={() => setIsVideoOff(!isVideoOff)} 
                  className={`p-4 rounded-full transition-colors ${isVideoOff ? 'bg-rose-500 text-white' : 'bg-slate-700 text-white hover:bg-slate-600'}`}
                >
                  {isVideoOff ? <CameraOff className="w-6 h-6" /> : <Camera className="w-6 h-6" />}
                </button>
                <button 
                  onClick={() => setShowTelehealth(false)} 
                  className="px-8 py-4 rounded-full bg-rose-500 hover:bg-rose-600 text-white transition-colors flex items-center gap-2 font-bold shadow-lg shadow-rose-500/20"
                >
                  <PhoneOff className="w-6 h-6" /> End Call
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
