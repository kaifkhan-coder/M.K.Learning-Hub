import React, { useState } from 'react';
import { Lock, CheckCircle2, X } from 'lucide-react';
import { translations } from '../data/translations';
import { Language } from '../types';

interface ParentGateModalProps {
  isOpen: boolean;
  lang: Language;
  parentPin: string;
  onSuccess: () => void;
  onClose: () => void;
}

export const ParentGateModal: React.FC<ParentGateModalProps> = ({
  isOpen,
  lang,
  parentPin,
  onSuccess,
  onClose
}) => {
  if (!isOpen) return null;

  const [num1] = useState(Math.floor(Math.random() * 5) + 3);
  const [num2] = useState(Math.floor(Math.random() * 5) + 2);
  const [inputAnswer, setInputAnswer] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const t = translations[lang] || translations.en;
  const correctAnswer = num1 + num2;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(inputAnswer, 10) === correctAnswer || inputAnswer === parentPin) {
      setErrorMsg('');
      onSuccess();
    } else {
      setErrorMsg('Incorrect answer or PIN. Please try again!');
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-indigo-100 max-w-md w-full relative animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-indigo-100 text-indigo-700 rounded-2xl">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">{t.parentLockTitle}</h3>
            <p className="text-xs text-slate-500 font-medium">{t.parentLockDesc}</p>
          </div>
        </div>

        <form onSubmit={handleVerify} className="space-y-4">
          <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 text-center">
            <span className="text-2xl font-black text-indigo-900">
              {num1} + {num2} = ?
            </span>
          </div>

          <input
            type="number"
            value={inputAnswer}
            onChange={(e) => setInputAnswer(e.target.value)}
            placeholder="Type total or PIN..."
            className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-indigo-600 focus:outline-none text-center text-xl font-bold"
            autoFocus
          />

          {errorMsg && <p className="text-xs font-bold text-rose-600 text-center">{errorMsg}</p>}

          <button
            type="submit"
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm rounded-2xl shadow-md transition flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" /> {t.verifyBtn}
          </button>
        </form>
      </div>
    </div>
  );
};
