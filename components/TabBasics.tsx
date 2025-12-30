import React, { useState } from 'react';
import { Lock, Unlock, ShieldAlert, Car, Eye } from 'lucide-react';

const TabBasics: React.FC = () => {
  const [isSecure, setIsSecure] = useState(false);

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h2 className="text-2xl font-bold text-cyber-green mb-4 font-mono flex items-center gap-2">
          <span className="text-white">01.</span> The Tunnel Visualizer
        </h2>
        <p className="text-gray-300 mb-6">
          SSL/TLS creates an encrypted tunnel between the user and the website.
          Without it, data travels openly across the internet, vulnerable to interception.
        </p>

        {/* Controls */}
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono text-sm uppercase text-gray-400">Security Protocol:</span>
          <button
            onClick={() => setIsSecure(!isSecure)}
            className={`px-6 py-2 rounded-full font-bold transition-all flex items-center gap-2 ${
              isSecure 
                ? 'bg-cyber-green text-black hover:bg-green-400 shadow-[0_0_15px_rgba(0,255,65,0.5)]' 
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {isSecure ? <Lock size={18} /> : <Unlock size={18} />}
            {isSecure ? 'SSL/TLS ENABLED' : 'SSL/TLS DISABLED'}
          </button>
        </div>

        {/* Simulation Area */}
        <div className="relative h-64 bg-gray-900 rounded-lg overflow-hidden border-2 border-dashed border-gray-700 flex flex-col justify-center">
          
          {/* Road */}
          <div className="absolute top-1/2 left-0 w-full h-24 -mt-12 bg-gray-800 border-y border-gray-600 flex items-center justify-center">
            <div className="w-full border-t border-dashed border-gray-500 opacity-30"></div>
          </div>

          {/* User & Server Labels */}
          <div className="absolute left-4 top-1/2 -mt-20 flex flex-col items-center z-10">
            <div className="bg-blue-600 p-3 rounded-lg shadow-lg mb-2">
              <span className="font-mono font-bold text-white">USER</span>
            </div>
          </div>
          <div className="absolute right-4 top-1/2 -mt-20 flex flex-col items-center z-10">
            <div className="bg-purple-600 p-3 rounded-lg shadow-lg mb-2">
              <span className="font-mono font-bold text-white">SERVER</span>
            </div>
          </div>

          {/* Tunnel (Visible only when secure) */}
          <div 
            className={`absolute top-1/2 left-1/4 w-1/2 h-32 -mt-16 bg-gray-700 border-y-4 border-cyber-green opacity-90 transition-all duration-500 z-20 flex items-center justify-center backdrop-blur-sm
              ${isSecure ? 'scale-100 opacity-90' : 'scale-y-0 opacity-0'}
            `}
          >
            <div className="text-cyber-green font-mono font-bold tracking-widest opacity-20 text-4xl select-none">
              ENCRYPTED TUNNEL
            </div>
          </div>

          {/* Moving Car */}
          <div className="absolute top-1/2 -mt-6 left-0 animate-drive z-30">
             <div className="bg-yellow-500 p-2 rounded shadow-lg relative w-16 h-10 flex items-center justify-center">
                <Car className="text-black w-full h-full" />
                {/* Data Packet */}
                <div className={`absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-black text-xs px-2 py-1 rounded font-mono font-bold border border-gray-400
                  ${isSecure ? 'bg-cyber-green border-cyber-green' : 'bg-white'}
                `}>
                  {isSecure ? '******' : 'PW:123'}
                </div>
             </div>
          </div>

          {/* Hacker */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center z-40">
            <div className={`transition-all duration-300 flex flex-col items-center ${isSecure ? 'opacity-50 grayscale' : 'opacity-100'}`}>
              <ShieldAlert size={48} className="text-cyber-red mb-2" />
              <div className="bg-cyber-red text-white text-xs px-2 py-1 rounded font-bold uppercase">
                Hacker
              </div>
            </div>
            
            {/* Hacker Vision */}
            <div className="mt-2 h-8 flex items-center justify-center">
              {isSecure ? (
                <div className="text-gray-500 font-mono text-sm flex items-center gap-1">
                  <Eye size={14} /> Can't see data
                </div>
              ) : (
                <div className="text-cyber-red font-mono font-bold text-sm animate-pulse flex items-center gap-1">
                  <Eye size={14} /> "I see: PW:123"
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TabBasics;