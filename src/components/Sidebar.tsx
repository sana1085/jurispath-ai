import React from 'react';
import { Scale, Gavel, FileText, HelpCircle, ShieldAlert, Users, PlusCircle } from 'lucide-react';

interface SidebarProps {
  onNewSession: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onNewSession }) => {
  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-full border-r border-slate-700">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center font-bold text-white shadow-lg">
            JP
          </div>
          <h1 className="text-lg font-bold tracking-tight text-white leading-none">JurisPath AI</h1>
        </div>
        <p className="text-[10px] text-emerald-400 font-sans uppercase tracking-[0.2em] font-semibold">Legal Navigation System</p>
      </div>

      <div className="px-4 py-4">
        <button 
          onClick={onNewSession}
          className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded text-[13px] font-bold transition-all shadow-sm uppercase tracking-tight"
        >
          <PlusCircle size={16} />
          New Consultation
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
        <div>
          <h3 className="text-[11px] uppercase tracking-widest text-slate-500 font-bold px-2 mb-3">Primary Categories</h3>
          <ul className="space-y-1">
            <SidebarLink icon={<div className="w-1 h-1 bg-emerald-500 rounded-full" />} label="Property & Tenancy" active />
            <SidebarLink icon={<Gavel size={14} className="opacity-40" />} label="Family Law" />
            <SidebarLink icon={<ShieldAlert size={14} className="opacity-40" />} label="Consumer Rights" />
            <SidebarLink icon={<FileText size={14} className="opacity-40" />} label="Inheritance" />
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] uppercase tracking-widest text-slate-500 font-bold px-2 mb-3">Document Templates</h3>
          <ul className="space-y-1">
            <SidebarLink icon={<FileText size={14} className="opacity-40" />} label="Legal Notice" badge="Rs. 200" />
            <SidebarLink icon={<FileText size={14} className="opacity-40" />} label="Rent Agreement" badge="Rs. 500" />
          </ul>
        </div>
      </nav>

      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <div className="p-3 bg-slate-900 rounded-lg border border-slate-700">
          <p className="text-[10px] text-slate-500 mb-1 font-mono uppercase tracking-tighter">Security Status</p>
          <p className="text-[11px] text-emerald-400 font-semibold uppercase tracking-tighter">PECA (2016) Compliant</p>
        </div>
      </div>
    </div>
  );
};

const SidebarLink: React.FC<{ icon: React.ReactNode; label: string; badge?: string; active?: boolean }> = ({ icon, label, badge, active }) => (
  <li className={`group cursor-pointer flex items-center justify-between px-2 py-2 rounded transition-colors ${active ? 'bg-slate-800 border-l-4 border-emerald-500 rounded-l-none' : 'hover:bg-slate-800'}`}>
    <div className="flex items-center gap-3 text-slate-300 group-hover:text-white transition-colors">
      <span className="flex items-center justify-center transition-colors">{icon}</span>
      <span className="text-[13px] font-medium">{label}</span>
    </div>
    {badge && (
      <span className="text-[9px] bg-slate-700 text-slate-400 px-1.5 py-0.5 rounded font-bold uppercase tracking-tighter">
        {badge}
      </span>
    )}
  </li>
);

export default Sidebar;
