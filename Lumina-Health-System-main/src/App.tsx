/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { HeartbeatLoader } from './components/Loaders';
import { PatientDashboard } from './views/PatientDashboard';
import { DoctorPortal } from './views/DoctorPortal';
import { Blueprint } from './views/Blueprint';

export default function App() {
  const [currentTab, setCurrentTab] = useState('patient');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial app loading for the requested heartbeat animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] relative overflow-hidden font-sans flex text-slate-800">
      
      {/* Decorative Glassmorphic Background Elements */}
      <div className="absolute top-[-20%] left-[10%] w-[40rem] h-[40rem] bg-indigo-400/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-emerald-400/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-[40%] left-[40%] w-[20rem] h-[20rem] bg-blue-300/20 rounded-full blur-[100px] pointer-events-none" />

      {/* App Shell */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div 
            key="loader"
            className="absolute inset-0 z-50 flex items-center justify-center bg-[#f8fafc]/80 backdrop-blur-sm"
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
             <HeartbeatLoader />
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            className="relative z-10 flex w-full h-screen overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Sidebar currentTab={currentTab} setTab={setCurrentTab} />
            
            <main className="flex-1 overflow-y-auto">
              {/* Top Navigation Spacer/Header could go here */}
              <div className="h-4"></div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="min-h-full"
                >
                  {currentTab === 'patient' && <PatientDashboard />}
                  {currentTab === 'doctor' && <DoctorPortal />}
                  {currentTab === 'blueprint' && <Blueprint />}
                </motion.div>
              </AnimatePresence>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
