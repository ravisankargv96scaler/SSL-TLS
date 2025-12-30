import React, { useState } from 'react';
import { Key, Lock, Unlock, ArrowRight, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';

const TabEncryption: React.FC = () => {
  const [mode, setMode] = useState<'symmetric' | 'asymmetric'>('symmetric');
  
  // Symmetric State
  const [symMsg, setSymMsg] = useState('');
  const [symEncrypted, setSymEncrypted] = useState('');
  const [symKey, setSymKey] = useState<string | null>(null);

  // Asymmetric State
  const [asymMsg, setAsymMsg] = useState('');
  const [asymStatus, setAsymStatus] = useState<'open' | 'locked' | 'unlocked'>('open');
  const [feedback, setFeedback] = useState('');

  const handleSymEncrypt = () => {
    if (!symKey) return;
    setSymEncrypted(btoa(symMsg || 'Secret'));
  };

  const handleSymDecrypt = () => {
    if (!symKey) return;
    setSymEncrypted(''); // Reset for visual simulation of reading
    alert(`Decrypted Message: ${symMsg || 'Secret'}`);
  };

  const attemptAsymUnlock = (keyType: 'public' | 'private') => {
    if (asymStatus !== 'locked') return;

    if (keyType === 'public') {
      setFeedback('Error: Public key cannot decrypt messages it encrypted! Only the Private key can.');
    } else {
      setAsymStatus('unlocked');
      setFeedback('Success! Private key unlocked the message.');
    }
  };

  return (
    <div className="flex flex-col space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h2 className="text-2xl font-bold text-cyber-green mb-4 font-mono flex items-center gap-2">
          <span className="text-white">02.</span> Encryption Lab
        </h2>
        
        {/* Sub-nav */}
        <div className="flex gap-4 border-b border-gray-700 mb-6">
          <button
            onClick={() => setMode('symmetric')}
            className={`pb-2 font-mono font-bold transition-colors ${mode === 'symmetric' ? 'text-cyber-blue border-b-2 border-cyber-blue' : 'text-gray-500 hover:text-gray-300'}`}
          >
            Symmetric (Same Key)
          </button>
          <button
            onClick={() => setMode('asymmetric')}
            className={`pb-2 font-mono font-bold transition-colors ${mode === 'asymmetric' ? 'text-purple-400 border-b-2 border-purple-400' : 'text-gray-500 hover:text-gray-300'}`}
          >
            Asymmetric (Public/Private)
          </button>
        </div>

        {/* Symmetric Zone */}
        {mode === 'symmetric' && (
          <div className="animate-fadeIn">
            <p className="text-gray-300 mb-6">
              Symmetric encryption uses the <strong>same key</strong> to lock and unlock data. It is very fast but risky to share the key.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 items-center bg-gray-900 p-6 rounded-lg border border-gray-700">
              {/* Step 1: Key Gen */}
              <div className="flex flex-col items-center text-center space-y-3">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors ${symKey ? 'bg-yellow-500 text-black' : 'bg-gray-700 text-gray-500'}`}>
                  <Key size={32} />
                </div>
                <button 
                  onClick={() => setSymKey('SECRET_KEY_123')}
                  className="px-4 py-2 bg-cyber-blue text-black font-bold rounded hover:bg-cyan-400 transition"
                >
                  {symKey ? 'Regenerate Key' : 'Generate Key'}
                </button>
              </div>

              {/* Step 2: Encrypt */}
              <div className="col-span-2 space-y-4">
                <div className="flex gap-2 items-center">
                  <input 
                    type="text" 
                    placeholder="Type a secret..." 
                    className="bg-gray-800 border border-gray-600 p-2 rounded flex-1 text-white font-mono"
                    value={symMsg}
                    onChange={(e) => setSymMsg(e.target.value)}
                  />
                  <ArrowRight className="text-gray-500" />
                  <div className={`p-2 rounded font-mono text-sm w-32 truncate ${symEncrypted ? 'bg-red-900 text-red-200' : 'bg-gray-800 text-gray-500'}`}>
                    {symEncrypted || 'Waiting...'}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    disabled={!symKey}
                    onClick={handleSymEncrypt}
                    className="flex-1 py-2 border border-yellow-500 text-yellow-500 rounded hover:bg-yellow-500/10 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Lock (Encrypt)
                  </button>
                  <button 
                    disabled={!symEncrypted}
                    onClick={handleSymDecrypt}
                    className="flex-1 py-2 border border-green-500 text-green-500 rounded hover:bg-green-500/10 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Unlock (Decrypt)
                  </button>
                </div>
                {!symKey && <p className="text-xs text-yellow-500">Generate a key first!</p>}
              </div>
            </div>
          </div>
        )}

        {/* Asymmetric Zone */}
        {mode === 'asymmetric' && (
          <div className="animate-fadeIn">
            <p className="text-gray-300 mb-6">
              Asymmetric encryption uses a <strong>Public Key</strong> to lock and a <strong>Private Key</strong> to unlock. 
              Anyone can lock a message for you, but only you can read it.
            </p>

            <div className="flex flex-col md:flex-row gap-8 bg-gray-900 p-6 rounded-lg border border-gray-700">
              
              {/* Tools */}
              <div className="w-full md:w-1/3 space-y-4 border-r border-gray-700 pr-4">
                <h3 className="font-bold text-gray-400 uppercase text-xs">My Keys</h3>
                
                <div className="bg-green-900/30 border border-green-600 p-3 rounded flex items-center gap-3">
                  <Key className="text-green-500" />
                  <div>
                    <div className="text-green-400 font-bold text-sm">Public Key</div>
                    <div className="text-xs text-gray-400">Shared with everyone</div>
                  </div>
                </div>

                <div className="bg-red-900/30 border border-red-600 p-3 rounded flex items-center gap-3">
                  <Key className="text-red-500" />
                  <div>
                    <div className="text-red-400 font-bold text-sm">Private Key</div>
                    <div className="text-xs text-gray-400">Kept secret</div>
                  </div>
                </div>

                <div className="mt-8">
                  <label className="text-xs uppercase text-gray-500 font-bold">Message to Send:</label>
                  <input 
                    type="text" 
                    value={asymMsg}
                    onChange={(e) => setAsymMsg(e.target.value)}
                    placeholder="Hello World"
                    className="w-full bg-gray-800 border border-gray-600 p-2 rounded mt-1 text-white font-mono"
                  />
                </div>
              </div>

              {/* Action Area */}
              <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                
                {/* The Box */}
                <div className={`relative w-48 h-48 border-4 rounded-xl flex items-center justify-center transition-all duration-500
                  ${asymStatus === 'open' ? 'border-gray-500 bg-gray-800' : ''}
                  ${asymStatus === 'locked' ? 'border-green-500 bg-green-900/20' : ''}
                  ${asymStatus === 'unlocked' ? 'border-cyber-blue bg-blue-900/20' : ''}
                `}>
                  {asymStatus === 'open' && <div className="text-gray-500 font-mono text-center px-2">{asymMsg || 'Empty Box'}</div>}
                  {asymStatus === 'locked' && <Lock size={64} className="text-green-500" />}
                  {asymStatus === 'unlocked' && <div className="text-cyber-blue font-mono font-bold">{asymMsg}</div>}
                </div>

                {/* Controls */}
                <div className="flex gap-2 w-full">
                   {asymStatus === 'open' && (
                     <button 
                       onClick={() => {
                         if (!asymMsg) return alert("Type a message first");
                         setAsymStatus('locked');
                         setFeedback("Message locked with Public Key. Now secure.");
                       }}
                       className="w-full py-2 bg-green-600 hover:bg-green-500 text-white font-bold rounded flex items-center justify-center gap-2"
                     >
                       <Lock size={16} /> Lock with Public Key
                     </button>
                   )}

                   {asymStatus === 'locked' && (
                     <div className="flex w-full gap-2">
                        <button 
                          onClick={() => attemptAsymUnlock('public')}
                          className="flex-1 py-2 border border-green-600 text-green-500 hover:bg-green-900/30 font-bold rounded text-xs"
                        >
                          Use Public Key?
                        </button>
                        <button 
                          onClick={() => attemptAsymUnlock('private')}
                          className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-white font-bold rounded text-xs"
                        >
                          Use Private Key
                        </button>
                     </div>
                   )}
                   
                   {asymStatus === 'unlocked' && (
                     <button 
                       onClick={() => {
                         setAsymStatus('open');
                         setFeedback('');
                         setAsymMsg('');
                       }}
                       className="w-full py-2 border border-gray-600 text-gray-400 hover:bg-gray-800 rounded flex items-center justify-center gap-2"
                     >
                       <RefreshCw size={16} /> Reset
                     </button>
                   )}
                </div>

                {/* Feedback Log */}
                <div className={`h-12 flex items-center text-sm font-mono ${feedback.includes('Success') ? 'text-cyber-green' : 'text-yellow-400'}`}>
                   {feedback && (feedback.includes('Error') ? <AlertCircle size={16} className="mr-2"/> : <CheckCircle size={16} className="mr-2"/>)}
                   {feedback}
                </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TabEncryption;