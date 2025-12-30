import React, { useState } from 'react';
import TabNavigation from './components/TabNavigation';
import TabBasics from './components/TabBasics';
import TabEncryption from './components/TabEncryption';
import TabHandshake from './components/TabHandshake';
import TabCertificates from './components/TabCertificates';
import TabMITM from './components/TabMITM';
import TabQuiz from './components/TabQuiz';
import { TabId } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>(TabId.BASICS);

  return (
    <div className="min-h-screen bg-cyber-900 text-gray-200 font-sans flex flex-col md:flex-row overflow-hidden">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-cyber-800 p-4 border-b border-cyber-700 flex justify-between items-center">
        <span className="text-cyber-green font-bold font-mono">SSL/TLS GUIDE</span>
      </div>

      {/* Navigation (Sidebar on Desktop, Scrollbar on Mobile) */}
      <TabNavigation activeTab={activeTab} onChange={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
        <div className="max-w-4xl mx-auto h-full">
          
          {/* Header for content */}
          <div className="mb-2 flex items-center gap-2 text-xs text-cyber-blue font-mono uppercase tracking-widest opacity-60">
             <span>System Status: Online</span>
             <span className="animate-pulse">●</span>
          </div>

          {/* Dynamic Tab Content */}
          <div className="animate-fadeIn pb-12">
            {activeTab === TabId.BASICS && <TabBasics />}
            {activeTab === TabId.ENCRYPTION && <TabEncryption />}
            {activeTab === TabId.HANDSHAKE && <TabHandshake />}
            {activeTab === TabId.CERTIFICATES && <TabCertificates />}
            {activeTab === TabId.MITM && <TabMITM />}
            {activeTab === TabId.QUIZ && <TabQuiz />}
          </div>

        </div>
      </main>

    </div>
  );
};

export default App;