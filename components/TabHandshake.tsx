import React, { useState, useEffect } from 'react';
import { Monitor, Server, ArrowRight, ArrowLeft, Lock, FileBadge, ShieldCheck, Play, RotateCcw } from 'lucide-react';
import { HandshakeStep } from '../types';

const steps: HandshakeStep[] = [
  { id: 0, title: "Idle", description: "Click start to begin the TLS 1.3 Handshake.", sender: 'both' },
  { id: 1, title: "Client Hello", description: "I want to connect. I support TLS 1.3 and these cipher suites.", sender: 'client' },
  { id: 2, title: "Server Hello + Certificate", description: "Agreed on TLS 1.3. Here is my Digital Certificate to prove who I am.", sender: 'server' },
  { id: 3, title: "Certificate Verification", description: "Client checks the Certificate against a Trusted CA. (Valid!)", sender: 'client' },
  { id: 4, title: "Key Exchange", description: "Client generates a 'Pre-Master Secret', encrypts it with Server's Public Key, and sends it.", sender: 'client' },
  { id: 5, title: "Derive Session Keys", description: "Both sides calculate the final Symmetric Session Key using the secret.", sender: 'both' },
  { id: 6, title: "Secure Connection", description: "Handshake complete. The padlock is locked. Data is now encrypted.", sender: 'both' },
];

const TabHandshake: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isAutoPlaying && currentStep < 6) {
      interval = setInterval(() => {
        setCurrentStep(prev => prev + 1);
      }, 2500); // 2.5s per step for readability
    } else if (currentStep >= 6) {
      setIsAutoPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, currentStep]);

  const reset = () => {
    setIsAutoPlaying(false);
    setCurrentStep(0);
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700 relative overflow-hidden">
        <h2 className="text-2xl font-bold text-cyber-green mb-4 font-mono flex items-center gap-2">
          <span className="text-white">03.</span> Handshake Simulator
        </h2>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-900 h-2 rounded-full mb-8 overflow-hidden">
          <div 
            className="h-full bg-cyber-green transition-all duration-500 ease-in-out" 
            style={{ width: `${(currentStep / 6) * 100}%` }}
          ></div>
        </div>

        {/* Visual Stage */}
        <div className="flex justify-between items-start mb-8 min-h-[300px] relative">
          
          {/* Client Entity */}
          <div className="flex flex-col items-center w-1/4 z-10">
            <Monitor size={64} className={`mb-2 transition-colors duration-300 ${currentStep === 6 ? 'text-cyber-green' : 'text-cyber-blue'}`} />
            <span className="font-mono font-bold text-cyber-blue">CLIENT</span>
            <div className="mt-4 text-xs text-gray-400 text-center font-mono">
              {currentStep >= 3 && <div className="text-green-400 flex items-center justify-center gap-1"><ShieldCheck size={12}/> Verified</div>}
              {currentStep >= 5 && <div className="text-yellow-400 mt-1">🔑 Session Key</div>}
            </div>
          </div>

          {/* Animation Zone (Middle) */}
          <div className="flex-1 flex flex-col items-center justify-center pt-8">
            {/* Step Indicators */}
            <div className="text-center h-16 mb-4">
              <h3 className="text-xl font-bold text-white transition-all duration-300">{steps[currentStep].title}</h3>
              <p className="text-sm text-gray-400 animate-fadeIn key={currentStep}">{steps[currentStep].description}</p>
            </div>

            {/* Arrows & Packets */}
            <div className="relative w-full h-24 flex items-center justify-center">
               {/* Client Hello Arrow */}
               {currentStep === 1 && (
                 <div className="animate-slideRight flex items-center text-cyber-blue">
                   <span className="font-mono text-xs mr-2">Hello</span>
                   <ArrowRight size={48} />
                 </div>
               )}
               {/* Server Hello Arrow */}
               {currentStep === 2 && (
                 <div className="animate-slideLeft flex items-center text-purple-400">
                   <ArrowLeft size={48} />
                   <div className="ml-2 flex flex-col items-center">
                     <span className="font-mono text-xs">Hello</span>
                     <FileBadge size={16} />
                   </div>
                 </div>
               )}
               {/* Key Exchange Arrow */}
               {currentStep === 4 && (
                 <div className="animate-slideRight flex items-center text-yellow-500">
                   <Lock size={16} className="mr-1" />
                   <span className="font-mono text-xs mr-2">Secret</span>
                   <ArrowRight size={48} />
                 </div>
               )}
               {/* Secure State */}
               {currentStep === 6 && (
                 <div className="animate-pulse text-cyber-green scale-150">
                   <Lock size={64} />
                 </div>
               )}
            </div>
          </div>

          {/* Server Entity */}
          <div className="flex flex-col items-center w-1/4 z-10">
            <Server size={64} className={`mb-2 transition-colors duration-300 ${currentStep === 6 ? 'text-cyber-green' : 'text-purple-500'}`} />
            <span className="font-mono font-bold text-purple-500">SERVER</span>
            <div className="mt-4 text-xs text-gray-400 text-center font-mono">
              {currentStep >= 2 && <div className="text-purple-300 flex items-center justify-center gap-1"><FileBadge size={12}/> Cert Sent</div>}
              {currentStep >= 5 && <div className="text-yellow-400 mt-1">🔑 Session Key</div>}
            </div>
          </div>

        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4">
          {!isAutoPlaying && currentStep < 6 && (
            <button 
              onClick={() => setIsAutoPlaying(true)}
              className="px-8 py-3 bg-cyber-green text-black font-bold rounded hover:bg-green-400 shadow-lg shadow-green-900/50 flex items-center gap-2"
            >
              <Play size={20} fill="black" /> Start Handshake
            </button>
          )}
          
          {(currentStep > 0) && (
             <button 
               onClick={reset}
               className="px-6 py-3 border border-gray-600 text-gray-300 font-bold rounded hover:bg-gray-800 flex items-center gap-2"
             >
               <RotateCcw size={18} /> Reset
             </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default TabHandshake;