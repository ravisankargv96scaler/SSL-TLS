import React from 'react';
import { TabId } from '../types';
import { Shield, Lock, Activity, FileKey, Fingerprint, HelpCircle } from 'lucide-react';

interface Props {
  activeTab: TabId;
  onChange: (id: TabId) => void;
}

const TabNavigation: React.FC<Props> = ({ activeTab, onChange }) => {
  const tabs = [
    { id: TabId.BASICS, label: 'The Basics', icon: Shield },
    { id: TabId.ENCRYPTION, label: 'Encryption', icon: Lock },
    { id: TabId.HANDSHAKE, label: 'Handshake', icon: Activity },
    { id: TabId.CERTIFICATES, label: 'Certificates', icon: FileKey },
    { id: TabId.MITM, label: 'MITM Attack', icon: Fingerprint },
    { id: TabId.QUIZ, label: 'Quiz', icon: HelpCircle },
  ];

  return (
    <nav className="bg-cyber-800/50 backdrop-blur border-b border-cyber-700 md:border-b-0 md:border-r md:w-64 md:h-full flex md:flex-col overflow-x-auto md:overflow-visible">
      <div className="p-6 hidden md:block">
        <h1 className="text-2xl font-bold text-cyber-green font-mono tracking-tighter">SECURE<br/>PROTOCOL</h1>
        <div className="text-xs text-gray-500 mt-1 uppercase tracking-widest">Interactive Guide</div>
      </div>
      
      <div className="flex md:flex-col w-full">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`flex items-center gap-3 p-4 md:px-6 md:py-4 text-sm font-bold transition-all whitespace-nowrap md:whitespace-normal
                ${isActive 
                  ? 'bg-cyber-700/50 text-cyber-green border-b-2 md:border-b-0 md:border-l-4 border-cyber-green' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border-b-2 md:border-b-0 md:border-l-4 border-transparent'
                }
              `}
            >
              <Icon size={20} className={isActive ? 'text-cyber-green' : 'text-gray-500'} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="hidden md:block mt-auto p-6 text-xs text-gray-600 font-mono">
        v1.0.0<br/>React + Tailwind
      </div>
    </nav>
  );
};

export default TabNavigation;