import React, { useState } from 'react';
import { Lock, Unlock, ShieldAlert, BadgeCheck, Globe, XCircle } from 'lucide-react';

const TabCertificates: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [isHacked, setIsHacked] = useState(false);

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h2 className="text-2xl font-bold text-cyber-green mb-4 font-mono flex items-center gap-2">
          <span className="text-white">04.</span> Certificates & CAs
        </h2>
        <p className="text-gray-300 mb-8">
          Certificates prove a website's identity. Your browser trusts a set of "Root CAs". 
          If a website has a certificate signed by one of these, it gets the Lock icon.
        </p>

        {/* Browser Simulation */}
        <div className={`w-full bg-gray-200 rounded-lg overflow-hidden shadow-2xl transition-colors duration-500 ${isHacked ? 'border-4 border-red-500' : 'border-4 border-transparent'}`}>
          {/* Address Bar */}
          <div className="bg-gray-100 p-2 border-b border-gray-300 flex items-center gap-3">
            <div className="flex gap-1.5 ml-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            
            {/* The URL Bar */}
            <div 
              className={`flex-1 bg-white border rounded-md px-3 py-1.5 flex items-center gap-2 text-sm shadow-inner cursor-pointer select-none
                ${isHacked ? 'border-red-500 text-red-600 bg-red-50' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}
              `}
              onClick={() => setShowModal(true)}
            >
              {isHacked ? (
                <Unlock size={14} className="text-red-500" />
              ) : (
                <Lock size={14} className="text-green-600" />
              )}
              <span className={`font-mono ${isHacked ? 'line-through opacity-50' : ''}`}>https://</span>
              <span className="font-bold">secure-bank.com</span>
              {isHacked && <span className="ml-auto text-xs font-bold uppercase text-red-600">Not Secure</span>}
            </div>
          </div>

          {/* Web Content */}
          <div className="h-48 bg-white p-8 flex flex-col items-center justify-center text-gray-800 relative">
             {isHacked ? (
               <div className="text-center animate-pulse">
                 <ShieldAlert size={64} className="text-red-500 mx-auto mb-4" />
                 <h1 className="text-2xl font-bold text-red-600 mb-2">WARNING: Potential Security Risk</h1>
                 <p className="max-w-md mx-auto text-gray-600">
                   The certificate for this website is invalid. It might be an attacker trying to steal your information.
                 </p>
               </div>
             ) : (
               <div className="text-center">
                 <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                   <Globe className="text-white w-10 h-10" />
                 </div>
                 <h1 className="text-2xl font-bold text-gray-800">Welcome to Secure Bank</h1>
                 <p className="text-gray-500">Your connection is encrypted and verified.</p>
               </div>
             )}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-8 flex gap-4 justify-center">
          <button 
            onClick={() => { setIsHacked(false); setShowModal(false); }}
            className={`px-4 py-2 rounded font-bold border ${!isHacked ? 'bg-green-600 text-white border-green-600' : 'border-gray-600 text-gray-400 hover:border-white'}`}
          >
            Normal Connection
          </button>
          <button 
            onClick={() => { setIsHacked(true); setShowModal(false); }}
            className={`px-4 py-2 rounded font-bold border ${isHacked ? 'bg-red-600 text-white border-red-600' : 'border-gray-600 text-gray-400 hover:border-red-500 hover:text-red-500'}`}
          >
            Inject Fake Certificate (Attack)
          </button>
        </div>

        {/* Modal Overlay for Cert Details */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fadeIn">
            <div className="bg-white text-gray-900 rounded-lg shadow-2xl max-w-md w-full overflow-hidden">
              <div className="bg-gray-100 px-6 py-4 border-b flex justify-between items-center">
                <h3 className="font-bold text-lg">Certificate Viewer</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-black">
                  <XCircle size={24} />
                </button>
              </div>
              
              <div className="p-6">
                <div className="space-y-6 relative">
                  {/* Chain Line */}
                  <div className="absolute left-3 top-4 bottom-4 w-0.5 bg-gray-300 z-0"></div>

                  {/* Root CA */}
                  <div className="flex gap-4 relative z-10">
                    <div className="bg-yellow-100 p-2 rounded border border-yellow-300 h-fit">
                      <BadgeCheck className="text-yellow-600" size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-sm">DigiCert Global Root CA</div>
                      <div className="text-xs text-gray-500">Issued by: DigiCert Inc</div>
                      <div className="text-xs text-green-600 font-bold mt-1">✓ Trusted by System</div>
                    </div>
                  </div>

                  {/* Intermediate CA */}
                  <div className="flex gap-4 relative z-10">
                    <div className="bg-blue-100 p-2 rounded border border-blue-300 h-fit ml-4">
                      <BadgeCheck className="text-blue-600" size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-sm">DigiCert TLS RSA SHA256</div>
                      <div className="text-xs text-gray-500">Issued by: DigiCert Global Root CA</div>
                    </div>
                  </div>

                  {/* Leaf Cert (The Website) */}
                  <div className="flex gap-4 relative z-10">
                    <div className={`p-2 rounded border h-fit ml-8 ${isHacked ? 'bg-red-100 border-red-300' : 'bg-green-100 border-green-300'}`}>
                       {isHacked ? <ShieldAlert className="text-red-600" size={20} /> : <Globe className="text-green-600" size={20} />}
                    </div>
                    <div>
                      <div className="font-bold text-sm">www.secure-bank.com</div>
                      {isHacked ? (
                         <div className="text-xs text-red-600 font-bold bg-red-50 p-1 rounded mt-1 border border-red-200">
                           ⚠ ERROR: Invalid Issuer<br/>
                           Issued by: "Hacker's Fake CA"<br/>
                           (Not in Trust Store)
                         </div>
                      ) : (
                        <>
                          <div className="text-xs text-gray-500">Issued by: DigiCert TLS RSA SHA256</div>
                          <div className="text-xs text-gray-500 mt-1">Expires: 2025-12-31</div>
                        </>
                      )}
                    </div>
                  </div>

                </div>
              </div>
              
              <div className="bg-gray-50 px-6 py-4 border-t text-right">
                <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-black text-sm">Close</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default TabCertificates;