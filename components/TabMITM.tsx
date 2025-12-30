import React, { useState } from 'react';
import { User, Server, Skull, ArrowRight, X, ShieldAlert } from 'lucide-react';

const TabMITM: React.FC = () => {
  const [step, setStep] = useState(0);

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const reset = () => setStep(0);

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h2 className="text-2xl font-bold text-cyber-green mb-4 font-mono flex items-center gap-2">
          <span className="text-white">05.</span> Man-in-the-Middle (MITM)
        </h2>
        <p className="text-gray-300 mb-6">
          Without Authentication (Certificates), an attacker can sit between you and the server, pretending to be the server to you, and you to the server.
        </p>

        {/* Scene */}
        <div className="relative bg-gray-900 h-80 rounded-lg border border-gray-700 overflow-hidden mb-6 flex flex-col items-center justify-center p-4">
          
          <div className="flex justify-between w-full max-w-2xl items-center relative z-10">
            {/* User */}
            <div className="flex flex-col items-center">
              <div className="bg-blue-600 p-4 rounded-full mb-2 z-20 relative">
                <User className="text-white" size={32} />
              </div>
              <span className="text-cyber-blue font-bold font-mono">USER</span>
            </div>

            {/* Hacker (Middle) */}
            <div className={`flex flex-col items-center transition-opacity duration-500 ${step > 0 ? 'opacity-100' : 'opacity-20 grayscale'}`}>
              <div className="bg-red-600 p-4 rounded-full mb-2 z-20 relative shadow-[0_0_30px_rgba(255,0,0,0.5)]">
                <Skull className="text-white" size={40} />
              </div>
              <span className="text-cyber-red font-bold font-mono">ATTACKER</span>
            </div>

            {/* Server */}
            <div className="flex flex-col items-center">
               <div className="bg-purple-600 p-4 rounded-full mb-2 z-20 relative">
                <Server className="text-white" size={32} />
              </div>
              <span className="text-purple-400 font-bold font-mono">SERVER</span>
            </div>
          </div>

          {/* Connection Lines & Animations */}
          <div className="absolute top-1/2 left-0 w-full -mt-8 pointer-events-none">
             {/* Line: User to Hacker */}
             {step >= 1 && (
               <div className="absolute left-[15%] w-[35%] top-8 h-1 bg-red-500/50">
                  <div className="absolute -top-8 left-1/2 text-xs text-red-400 font-mono bg-black/50 px-1">"Hello Server"</div>
               </div>
             )}
             {/* Line: Hacker to Server */}
             {step >= 3 && (
                <div className="absolute right-[15%] w-[35%] top-8 h-1 bg-red-500/50">
                   <div className="absolute -top-8 left-1/2 text-xs text-red-400 font-mono bg-black/50 px-1">Forwarding...</div>
                </div>
             )}
          </div>

          {/* Messages / Events */}
          <div className="absolute bottom-4 text-center w-full px-4">
             {step === 0 && <div className="text-gray-500">Waiting to start connection...</div>}
             {step === 1 && <div className="text-red-400 font-bold animate-pulse">Attacker Intercepts Connection!</div>}
             {step === 2 && (
               <div className="bg-red-900/50 border border-red-500 p-2 rounded text-sm text-red-200 inline-block">
                 Attacker sends <strong>THEIR</strong> Public Key to User (pretending to be Server).
               </div>
             )}
             {step === 3 && (
               <div className="bg-red-900/50 border border-red-500 p-2 rounded text-sm text-red-200 inline-block">
                 User encrypts data with Attacker's Key. Attacker <strong>DECRYPTS</strong> and reads it!
               </div>
             )}
             {step === 4 && (
               <div className="flex flex-col items-center animate-bounceIn">
                 <div className="bg-cyber-green text-black px-4 py-2 rounded font-bold flex items-center gap-2 mb-2">
                   <ShieldAlert size={20} />
                   TLS PROTECTION ACTIVATED
                 </div>
                 <div className="text-cyber-green text-sm max-w-lg">
                   Wait! The user checks the Certificate. The Attacker cannot produce a valid certificate for "google.com" signed by a CA. Connection ABORTED.
                 </div>
               </div>
             )}
          </div>

        </div>

        {/* Step Controller */}
        <div className="flex justify-center gap-4">
          <button 
            onClick={reset}
            className="px-4 py-2 text-gray-400 hover:text-white"
          >
            Reset
          </button>
          <button 
            disabled={step >= 4}
            onClick={nextStep}
            className="px-8 py-3 bg-red-600 hover:bg-red-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold rounded flex items-center gap-2 transition"
          >
            {step === 4 ? 'Attack Failed (Blocked)' : 'Next Step'} <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TabMITM;