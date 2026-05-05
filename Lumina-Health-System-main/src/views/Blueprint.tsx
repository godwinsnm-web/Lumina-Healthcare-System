import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { Calendar, Clock, Copy, Database, Server, Smartphone, Layout, Palette, LayoutDashboard, Activity } from 'lucide-react';
import { motion } from 'motion/react';

export function Blueprint() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 pb-20">
      <div className="mb-10">
        <motion.h1 
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} 
          className="text-4xl font-display font-bold text-slate-800 mb-3"
        >
          Architectural Blueprint
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="text-slate-500 text-lg"
        >
          Implementation guides, API schemas, and styling architecture for Lumina Health.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Deliverable 1: Database Schema */}
        <GlassCard delay={0.1} className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-display font-bold text-slate-800">1. Database Schema (ERD)</h2>
          </div>
          <div className="bg-slate-800/90 text-slate-300 p-4 rounded-xl font-mono text-sm overflow-x-auto whitespace-pre border border-slate-700/50 shadow-inner">
            <span className="text-indigo-400">Table</span> Users {'{\n'}
            {'  '}id: UUID <span className="text-emerald-400">PK</span>{'\n'}
            {'  '}email: VARCHAR(255) <span className="text-slate-400">UNIQUE</span>{'\n'}
            {'  '}password_hash: VARCHAR(255){'\n'}
            {'  '}role: ENUM('PATIENT', 'DOCTOR', 'ADMIN'){'\n'}
            {'}'}{'\n\n'}
            <span className="text-indigo-400">Table</span> Patients {'{\n'}
            {'  '}id: UUID <span className="text-emerald-400">PK</span>{'\n'}
            {'  '}user_id: UUID <span className="text-indigo-300">FK {'>-'} Users.id</span>{'\n'}
            {'  '}dob: DATE{'\n'}
            {'  '}blood_type: VARCHAR(3){'\n'}
            {'}'}{'\n\n'}
            <span className="text-indigo-400">Table</span> Appointments {'{\n'}
            {'  '}id: UUID <span className="text-emerald-400">PK</span>{'\n'}
            {'  '}patient_id: UUID <span className="text-indigo-300">FK {'>-'} Patients.id</span>{'\n'}
            {'  '}doctor_id: UUID <span className="text-indigo-300">FK {'>-'} Doctors.id</span>{'\n'}
            {'  '}status: ENUM('SCHEDULED', 'COMPLETED'){'\n'}
            {'  '}appointment_time: TIMESTAMP{'\n'}
            {'}'}
          </div>
        </GlassCard>

        {/* Deliverable 2: REST API Endpoints */}
        <GlassCard delay={0.2} className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <Server className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-display font-bold text-slate-800">2. REST API Endpoints</h2>
          </div>
          <div className="space-y-3">
            <ApiRoute method="POST" path="/api/v1/auth/login" desc="JWT entry point" />
            <ApiRoute method="GET" path="/api/v1/patients/{id}/history" desc="Fetch timeline" />
            <ApiRoute method="POST" path="/api/v1/appointments" desc="Book new session" />
            <ApiRoute method="GET" path="/api/v1/doctors/{id}/queue" desc="Real-time patient queue" />
            <ApiRoute method="POST" path="/api/v1/prescriptions" desc="Create E-Prescription" />
            <ApiRoute method="GET" path="/api/v1/analytics/financial" desc="Admin revenue data" />
          </div>
        </GlassCard>

        {/* Deliverable 3: Component Architecture */}
        <GlassCard delay={0.3} className="p-6 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Layout className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-display font-bold text-slate-800">3. React Component Architecture</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/50 border border-white p-4 rounded-xl">
              <h3 className="font-semibold text-slate-800 mb-2 flex items-center gap-2"><LayoutDashboard className="w-4 h-4 text-indigo-500" /> Core Layout</h3>
              <ul className="text-sm space-y-1 text-slate-600">
                <li>• AppAuthBoundary</li>
                <li>• MainLayout (Grid)</li>
                <li>• GlassSidebar (Nav)</li>
                <li>• Topbar (User Profile)</li>
              </ul>
            </div>
            <div className="bg-white/50 border border-white p-4 rounded-xl">
              <h3 className="font-semibold text-slate-800 mb-2 flex items-center gap-2"><Smartphone className="w-4 h-4 text-emerald-500" /> Patient Views</h3>
              <ul className="text-sm space-y-1 text-slate-600">
                <li>• PatientDashboard (Page)</li>
                <li>• AppointmentCalendar (Widget)</li>
                <li>• MedicalHistoryTimeline</li>
                <li>• PrescriptionDownloader</li>
              </ul>
            </div>
            <div className="bg-white/50 border border-white p-4 rounded-xl">
              <h3 className="font-semibold text-slate-800 mb-2 flex items-center gap-2"><Activity className="w-4 h-4 text-rose-500" /> Doctor Views</h3>
              <ul className="text-sm space-y-1 text-slate-600">
                <li>• DoctorPortal (Page)</li>
                <li>• LiveQueueManager (Widget)</li>
                <li>• EPrescriptionForm</li>
                <li>• InteractionWarningModal</li>
              </ul>
            </div>
          </div>
        </GlassCard>

        {/* Deliverable 4: CSS Snippets */}
        <GlassCard delay={0.4} className="p-6 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-rose-100 text-rose-600 rounded-lg">
              <Palette className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-display font-bold text-slate-800">4. Glassmorphic CSS/Tailwind</h2>
          </div>
          <div className="bg-slate-800 text-slate-300 p-4 rounded-xl font-mono text-sm overflow-x-auto">
            <div className="text-slate-500 mb-2">/* Tailwind CSS Utility Classes Pattern */</div>
            <div className="mb-4">
              <span className="text-indigo-400">className</span>=
              <span className="text-emerald-300">"bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] rounded-2xl"</span>
            </div>
            <div className="text-slate-500 mb-2">/* Plain CSS Equivalent */</div>
            <div>
              <span className="text-indigo-400">.glass-card</span> {'{\n'}
              {'  '}background: <span className="text-emerald-300">rgba(255, 255, 255, 0.4)</span>;{'\n'}
              {'  '}backdrop-filter: <span className="text-emerald-300">blur(24px)</span>;{'\n'}
              {'  '}-webkit-backdrop-filter: <span className="text-emerald-300">blur(24px)</span>;{'\n'}
              {'  '}border: <span className="text-emerald-300">1px solid rgba(255, 255, 255, 0.6)</span>;{'\n'}
              {'  '}box-shadow: <span className="text-emerald-300">0 8px 32px rgba(0, 0, 0, 0.04)</span>;{'\n'}
              {'  '}border-radius: <span className="text-emerald-300">1rem</span>;{'\n'}
              {'}'}
            </div>
          </div>
        </GlassCard>

      </div>
    </div>
  );
}

function ApiRoute({ method, path, desc }: { method: string, path: string, desc: string }) {
  const methodColor = method === 'GET' ? 'bg-blue-100 text-blue-700' : 
                      method === 'POST' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100';
  return (
    <div className="flex items-center gap-3 p-3 bg-white/50 border border-white rounded-lg">
      <span className={`text-xs font-bold px-2 py-1 rounded w-14 text-center ${methodColor}`}>{method}</span>
      <span className="font-mono text-sm text-slate-700 flex-1">{path}</span>
      <span className="text-xs text-slate-500 hidden sm:block">{desc}</span>
    </div>
  );
}
