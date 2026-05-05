import { motion } from 'motion/react';
import { Activity, LayoutDashboard, FileText, Component, Settings, UserCircle, LogOut } from 'lucide-react';
import { useToast } from './Toast';

interface SidebarProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export function Sidebar({ currentTab, setTab }: SidebarProps) {
  const { showToast } = useToast();

  const navItems = [
    { id: 'patient', icon: UserCircle, label: 'Patient Dashboard' },
    { id: 'doctor', icon: Activity, label: 'Doctor Portal' },
    { id: 'blueprint', icon: FileText, label: 'Impl. Blueprint' },
  ];

  return (
    <aside className="w-64 bg-white/40 backdrop-blur-xl border border-white/60 shadow-xl rounded-3xl flex flex-col p-4 my-4 ml-4 z-20 flex-shrink-0">
      <div className="flex items-center gap-3 px-2 py-4 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <Activity className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="font-display font-bold text-xl tracking-tight text-slate-800">Lumina</h1>
          <p className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider">Health System</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className="w-full relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group outline-none"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute inset-0 bg-white/60 shadow-sm border border-white/80 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <item.icon className={`w-5 h-5 relative z-10 transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-500 group-hover:text-indigo-500'}`} />
              <span className={`font-medium text-sm relative z-10 transition-colors ${isActive ? 'text-indigo-900 font-semibold' : 'text-slate-600 group-hover:text-indigo-900'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto px-2 py-4">
        <button onClick={() => {
          showToast('Logging out... Redirecting...', 'info');
          setTimeout(() => setTab('patient'), 1500);
        }} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-white/50 hover:text-slate-800 transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
}
