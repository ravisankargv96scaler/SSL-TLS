import React, { useState } from 'react';
import { Question } from '../types';
import { CheckCircle, XCircle, Award } from 'lucide-react';

const questions: Question[] = [
  {
    id: 1,
    text: "Which encryption type is used for the bulk data transfer because it is faster?",
    options: ["Asymmetric Encryption", "Symmetric Encryption", "Hashing", "Encoding"],
    correctAnswer: 1,
    explanation: "Symmetric encryption is much faster computationally, so it is used for the session itself."
  },
  {
    id: 2,
    text: "What prevents a Man-in-the-Middle attack in TLS?",
    options: ["Faster internet speeds", "Stronger passwords", "Certificates & CA Verification", "Data Compression"],
    correctAnswer: 2,
    explanation: "Certificates signed by Trusted CAs prove the server's identity, preventing impersonation."
  },
  {
    id: 3,
    text: "Does TLS hide the domain name (website address) you are visiting from your ISP?",
    options: ["Yes, completely", "No (visible in SNI/DNS)", "Only in Incognito mode", "Yes, if using VPN"],
    correctAnswer: 1,
    explanation: "The initial handshake (SNI) and DNS queries usually reveal the domain, even if the content is hidden."
  }
];

const TabQuiz: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qId: number, optIdx: number) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qId]: optIdx }));
  };

  const score = questions.filter(q => answers[q.id] === q.correctAnswer).length;

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h2 className="text-2xl font-bold text-cyber-green mb-6 font-mono flex items-center gap-2">
          <span className="text-white">06.</span> Knowledge Check
        </h2>

        <div className="space-y-8">
          {questions.map((q, idx) => {
            const isCorrect = answers[q.id] === q.correctAnswer;
            const isWrong = answers[q.id] !== undefined && !isCorrect;
            
            return (
              <div key={q.id} className="bg-gray-900/50 p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-bold text-gray-200 mb-4 flex gap-2">
                  <span className="text-cyber-blue">Q{idx + 1}.</span> {q.text}
                </h3>
                
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`w-full text-left p-3 rounded border transition-all flex justify-between items-center
                        ${answers[q.id] === optIdx 
                           ? 'border-cyber-blue bg-blue-900/20 text-white' 
                           : 'border-gray-700 hover:bg-gray-800 text-gray-400'}
                        ${submitted && optIdx === q.correctAnswer ? 'border-green-500 bg-green-900/30 text-green-400' : ''}
                        ${submitted && answers[q.id] === optIdx && optIdx !== q.correctAnswer ? 'border-red-500 bg-red-900/30 text-red-400' : ''}
                      `}
                    >
                      {opt}
                      {submitted && optIdx === q.correctAnswer && <CheckCircle size={18} className="text-green-500" />}
                      {submitted && answers[q.id] === optIdx && optIdx !== q.correctAnswer && <XCircle size={18} className="text-red-500" />}
                    </button>
                  ))}
                </div>

                {submitted && (
                   <div className={`mt-4 text-sm p-3 rounded ${isCorrect ? 'bg-green-900/20 text-green-300' : 'bg-gray-800 text-gray-400'}`}>
                     <strong>Explanation:</strong> {q.explanation}
                   </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-gray-700 pt-6">
           {submitted ? (
             <div className="flex items-center gap-4 animate-bounceIn">
                <Award size={48} className={score === 3 ? 'text-yellow-400' : 'text-gray-500'} />
                <div>
                  <div className="text-2xl font-bold text-white">Score: {score} / 3</div>
                  <div className="text-sm text-gray-400">{score === 3 ? 'Perfect! You are a TLS Master.' : 'Good effort! Review the sections to learn more.'}</div>
                </div>
                <button 
                  onClick={() => { setSubmitted(false); setAnswers({}); }}
                  className="ml-8 px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white"
                >
                  Retry
                </button>
             </div>
           ) : (
             <button 
               onClick={() => setSubmitted(true)}
               disabled={Object.keys(answers).length < 3}
               className="w-full py-4 bg-cyber-green text-black font-bold rounded hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed"
             >
               Submit Answers
             </button>
           )}
        </div>

      </div>
    </div>
  );
};

export default TabQuiz;