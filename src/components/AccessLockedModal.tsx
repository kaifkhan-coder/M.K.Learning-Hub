import React, { useState } from 'react';
import { PermissionRequest, StudentProfile } from '../types';
import { Lock, ShieldAlert, KeyRound, CheckCircle2, Send, Phone, User, GraduationCap, ArrowRight } from 'lucide-react';
import { playCorrectSound, playWrongSound } from '../utils/soundEffects';

interface AccessLockedModalProps {
  isOpen: boolean;
  student: StudentProfile | null;
  parentPin: string;
  onRequestPermission: (req: Omit<PermissionRequest, 'id' | 'status'>) => void;
  onAdminUnlock: () => void;
  onClose?: () => void;
}

export const AccessLockedModal: React.FC<AccessLockedModalProps> = ({
  isOpen,
  student,
  parentPin,
  onRequestPermission,
  onAdminUnlock,
  onClose
}) => {
  if (!isOpen) return null;

  const [studentName, setStudentName] = useState(student ? student.name : '');
  const [parentPhone, setParentPhone] = useState(student ? student.parentPhone : '+91 ');
  const [grade, setGrade] = useState(student ? student.grade : 'Class 1');
  const [submitted, setSubmitted] = useState(false);

  const [masterPasscode, setMasterPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);
  const [showAdminPasscode, setShowAdminPasscode] = useState(false);

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !parentPhone.trim()) return;

    onRequestPermission({
      studentName: studentName.trim(),
      parentPhone: parentPhone.trim(),
      grade: grade.trim(),
      requestDate: new Date().toISOString().split('T')[0]
    });

    playCorrectSound();
    setSubmitted(true);
  };

  const handleVerifyPasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (masterPasscode.trim() === parentPin || masterPasscode.trim() === '1234') {
      playCorrectSound();
      onAdminUnlock();
    } else {
      playWrongSound();
      setPasscodeError(true);
      setTimeout(() => setPasscodeError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl border-4 border-rose-200 max-w-lg w-full relative space-y-6 my-8 animate-in fade-in zoom-in">
        {/* Top Warning Banner */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-3xl flex items-center justify-center mx-auto text-3xl shadow-sm border border-rose-200">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <span className="px-3 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-black uppercase tracking-wider">
              Access Restricted
            </span>
            <h2 className="text-2xl font-black text-slate-800 mt-2">
              Permission Required from Kaif Sir
            </h2>
            <p className="text-xs font-bold text-slate-500 max-w-sm mx-auto mt-1 leading-relaxed">
              No unauthorized person can use this learning application without explicit permission from Kaif Sir!
            </p>
          </div>
        </div>

        {/* Form or Submitted State */}
        {!submitted ? (
          <form onSubmit={handleSubmitRequest} className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
            <div className="text-xs font-black text-slate-700 uppercase flex items-center gap-1.5 border-b border-slate-200 pb-2">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              Request Access Permission Form
            </div>

            <div>
              <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                Student Full Name:
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Aarav Kumar"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-rose-500 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  Parent WhatsApp Mobile:
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-rose-500 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black text-slate-600 uppercase mb-1">
                  Grade / Class Standard:
                </label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    placeholder="Class 1-A"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-rose-500 bg-white"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Send Access Request to Kaif Sir
            </button>
          </form>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h4 className="font-extrabold text-sm text-emerald-900">Request Sent to Kaif Sir!</h4>
            <p className="text-xs text-emerald-700 font-medium">
              Kaif Sir will review your details and grant access in the Admin Dashboard shortly.
            </p>
          </div>
        )}

        {/* Master Passcode Unlock Option */}
        <div className="pt-2 border-t border-slate-100 space-y-3">
          <button
            type="button"
            onClick={() => setShowAdminPasscode(!showAdminPasscode)}
            className="text-xs font-black text-slate-500 hover:text-slate-800 flex items-center gap-1.5 mx-auto transition"
          >
            <KeyRound className="w-4 h-4 text-amber-500" />
            {showAdminPasscode ? 'Hide Passcode Entry' : 'Are you Kaif Sir? Enter Master Passcode'}
          </button>

          {showAdminPasscode && (
            <form onSubmit={handleVerifyPasscode} className="flex gap-2 max-w-sm mx-auto">
              <input
                type="password"
                value={masterPasscode}
                onChange={(e) => setMasterPasscode(e.target.value)}
                placeholder="Enter Kaif Sir PIN (Default: 1234)"
                className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs rounded-xl shadow transition"
              >
                Unlock
              </button>
            </form>
          )}

          {passcodeError && (
            <p className="text-xs font-bold text-rose-600 text-center animate-shake">
              Incorrect PIN! Default PIN is 1234.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
