
import React from 'react';
import { AppTab } from '../types';

interface SidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    {
      id: AppTab.IMAGE_EDITOR,
      label: 'Editor Mágico',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
      )
    },
    {
      id: AppTab.GENERAL_CHAT,
      label: 'Asistente IA',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      )
    },
    {
      id: AppTab.LIGA_MX,
      label: 'Experto Liga MX',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
      )
    },
  ];

  return (
    <aside className="w-16 md:w-64 glass border-r border-slate-700 h-full flex flex-col transition-all duration-300">
      <div className="p-4 md:p-6 flex items-center gap-3">
        <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
          <span className="font-bold text-lg">MG</span>
        </div>
        <h1 className="hidden md:block font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          Mini Gemini
        </h1>
      </div>

      <nav className="flex-1 px-2 py-4 space-y-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${
              activeTab === tab.id
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <div className={`transition-transform duration-200 ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110'}`}>
              {tab.icon}
            </div>
            <span className="hidden md:block font-medium truncate">
              {tab.label}
            </span>
            {activeTab === tab.id && (
              <div className="hidden md:block ml-auto w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="hidden md:block p-4 bg-slate-800/50 rounded-xl border border-slate-700 text-xs text-slate-500">
          <p className="font-semibold text-slate-300 mb-1">Potenciado por Gemini</p>
          <p>Usa IA de última generación para tus creaciones y consultas.</p>
        </div>
        <div className="md:hidden flex justify-center py-2 text-slate-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
