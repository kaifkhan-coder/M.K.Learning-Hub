import React, { useState } from 'react';
import { StudentProfile, Language } from '../types';
import { X, Check, UserPlus, Users, Sparkles, Star } from 'lucide-react';

interface StudentSelectorModalProps {
  isOpen: boolean;
  students: StudentProfile[];
  activeStudentId: string;
  lang: Language;
  onClose: () => void;
  onSelectStudent: (studentId: string) => void;
  onAddNewStudent: (name: string, age: number, grade: string, avatarEmoji: string) => void;
}

const AVATAR_OPTIONS = ['👦', '👧', '🦁', '🚀', '🦄', '👑', '🐱', '🐼', '🎨', '⚽'];

export const StudentSelectorModal: React.FC<StudentSelectorModalProps> = ({
  isOpen,
  students,
  activeStudentId,
  lang,
  onClose,
  onSelectStudent,
  onAddNewStudent
}) => {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [ageInput, setAgeInput] = useState(6);
  const [gradeInput, setGradeInput] = useState('Class 1-A');
  const [avatarSelected, setAvatarSelected] = useState('👦');

  if (!isOpen) return null;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onAddNewStudent(nameInput.trim(), ageInput, gradeInput.trim(), avatarSelected);
    setNameInput('');
    setIsAddingNew(false);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-indigo-100 max-w-md w-full relative space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-100 text-indigo-700 rounded-xl">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-800">Select Active Student</h3>
              <p className="text-xs text-slate-400 font-bold">Switch profiles to track individual learning</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-xl text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isAddingNew ? (
          <>
            {/* Student List */}
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {students.map((student) => {
                const isActive = student.id === activeStudentId;
                return (
                  <div
                    key={student.id}
                    onClick={() => {
                      onSelectStudent(student.id);
                      onClose();
                    }}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border-2 transition cursor-pointer ${
                      isActive
                        ? 'bg-indigo-50/80 border-indigo-600 shadow-sm'
                        : 'bg-slate-50 border-slate-100 hover:bg-slate-100/80 hover:border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-slate-100">
                        {student.avatarEmoji}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-slate-800">{student.name}</span>
                          {isActive && (
                            <span className="px-2 py-0.5 bg-indigo-600 text-white text-[10px] font-black rounded-md">
                              Active
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400 font-medium">
                          {student.grade} • {student.progress.stars} Stars ⭐ • {student.progress.totalMinutesLearned} Mins
                        </div>
                      </div>
                    </div>

                    {isActive && <Check className="w-5 h-5 text-indigo-600 font-bold" />}
                  </div>
                );
              })}
            </div>

            {/* Add New Student Button */}
            <button
              onClick={() => setIsAddingNew(true)}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-extrabold text-xs rounded-2xl shadow transition flex items-center justify-center gap-2 mt-2"
            >
              <UserPlus className="w-4 h-4" /> Add New Student Profile
            </button>
          </>
        ) : (
          /* Add Student Form */
          <form onSubmit={handleAddSubmit} className="space-y-3 pt-1">
            <div className="text-xs font-black text-slate-700 uppercase">Avatar Emoji:</div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {AVATAR_OPTIONS.map((emoji) => (
                <button
                  type="button"
                  key={emoji}
                  onClick={() => setAvatarSelected(emoji)}
                  className={`w-10 h-10 rounded-2xl text-xl flex items-center justify-center border-2 transition shrink-0 ${
                    avatarSelected === emoji ? 'bg-indigo-100 border-indigo-600 scale-105' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-black text-slate-600 uppercase mb-1">Student Full Name:</label>
              <input
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-black text-slate-600 uppercase mb-1">Age:</label>
                <input
                  type="number"
                  min="3"
                  max="12"
                  value={ageInput}
                  onChange={(e) => setAgeInput(parseInt(e.target.value) || 5)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold focus:border-indigo-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-600 uppercase mb-1">Class / Grade:</label>
                <input
                  type="text"
                  value={gradeInput}
                  onChange={(e) => setGradeInput(e.target.value)}
                  placeholder="Class 1-A"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold focus:border-indigo-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsAddingNew(false)}
                className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs rounded-xl transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl shadow transition"
              >
                Save Student
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
