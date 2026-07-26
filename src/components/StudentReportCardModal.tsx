import React, { useState } from 'react';
import { StudentProfile, Language } from '../types';
import {
  X,
  Award,
  Clock,
  BookOpen,
  BarChart3,
  Calendar,
  CheckCircle2,
  FileText,
  Printer,
  Sparkles,
  User,
  Star
} from 'lucide-react';
import { playStarEarnedSound } from '../utils/soundEffects';

interface StudentReportCardModalProps {
  isOpen: boolean;
  student: StudentProfile | null;
  lang: Language;
  onClose: () => void;
  onGrantBonusStars: (studentId: string, amount: number) => void;
  onUpdateNotes: (studentId: string, notes: string) => void;
}

export const StudentReportCardModal: React.FC<StudentReportCardModalProps> = ({
  isOpen,
  student,
  lang,
  onClose,
  onGrantBonusStars,
  onUpdateNotes
}) => {
  const [notesInput, setNotesInput] = useState(student?.teacherNotes || '');
  const [isSavedNotes, setIsSavedNotes] = useState(false);
  const [bonusAdded, setBonusAdded] = useState(false);

  if (!isOpen || !student) return null;

  const alphabetPercent = Math.round((student.progress.lettersMastered.length / 52) * 100);
  const mathAverage = Math.round(
    (student.progress.mathSkillsMastered.counting +
      student.progress.mathSkillsMastered.addition +
      student.progress.mathSkillsMastered.subtraction +
      student.progress.mathSkillsMastered.shapes +
      student.progress.mathSkillsMastered.sequences) / 5
  );

  const handleSaveNotes = () => {
    onUpdateNotes(student.id, notesInput);
    setIsSavedNotes(true);
    setTimeout(() => setIsSavedNotes(false), 2000);
  };

  const handleGrantStars = () => {
    playStarEarnedSound();
    onGrantBonusStars(student.id, 10);
    setBonusAdded(true);
    setTimeout(() => setBonusAdded(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl border-2 border-indigo-100 max-w-2xl w-full relative space-y-6 my-8">
        {/* Top Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-3xl flex items-center justify-center text-3xl shadow-md border-2 border-white">
              {student.avatarEmoji}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-700 rounded-lg text-xs font-black">
                  {student.grade}
                </span>
                <span className="text-xs text-slate-400 font-bold">Age: {student.age} years</span>
              </div>
              <h2 className="text-2xl font-black text-slate-800">{student.name}</h2>
              <p className="text-xs text-slate-400 font-medium flex items-center gap-1 mt-0.5">
                <Calendar className="w-3.5 h-3.5" /> Enrolled: {student.joinedDate}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-2xl text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Quick Award & Bonus Stars Bar */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Star className="w-6 h-6 text-amber-500 fill-amber-400 animate-pulse" />
            <div>
              <div className="text-xs font-extrabold text-amber-900 uppercase">Student Rewards Balance</div>
              <div className="text-lg font-black text-amber-700">
                {student.progress.stars} Stars • {student.progress.coins} Coins
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleGrantStars}
              className="w-full sm:w-auto px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs rounded-xl shadow transition flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" /> Grant 10 Stars ⭐
            </button>
            <button
              onClick={handlePrint}
              className="p-2 bg-white border border-amber-200 hover:bg-amber-100 text-slate-700 rounded-xl font-bold text-xs transition"
              title="Print Report Card"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {bonusAdded && (
          <div className="bg-emerald-50 text-emerald-800 p-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border border-emerald-200 animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Granted 10 bonus stars to {student.name}!
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
            <Clock className="w-5 h-5 text-blue-500 mx-auto mb-1" />
            <div className="text-[11px] font-bold text-slate-400 uppercase">Practice Time</div>
            <div className="text-lg font-black text-slate-800">{student.progress.totalMinutesLearned} Mins</div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
            <BookOpen className="w-5 h-5 text-amber-500 mx-auto mb-1" />
            <div className="text-[11px] font-bold text-slate-400 uppercase">Letters Mastered</div>
            <div className="text-lg font-black text-slate-800">
              {student.progress.lettersMastered.length} <span className="text-xs text-slate-400">/ 52</span>
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
            <BarChart3 className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
            <div className="text-[11px] font-bold text-slate-400 uppercase">Math Average</div>
            <div className="text-lg font-black text-slate-800">{mathAverage}%</div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-center">
            <Award className="w-5 h-5 text-purple-500 mx-auto mb-1" />
            <div className="text-[11px] font-bold text-slate-400 uppercase">Streak</div>
            <div className="text-lg font-black text-slate-800">{student.progress.streakDays} Days</div>
          </div>
        </div>

        {/* Skills Breakdown */}
        <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-3">
          <h3 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-indigo-600" /> Detailed Skill Mastery
          </h3>

          <div className="space-y-2.5 text-xs font-bold text-slate-700">
            <div>
              <div className="flex justify-between mb-1">
                <span>Alphabets (A-Z / a-z)</span>
                <span>{alphabetPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-400 h-full rounded-full"
                  style={{ width: `${Math.min(100, alphabetPercent)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Counting Garden</span>
                <span>{student.progress.mathSkillsMastered.counting}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-full rounded-full"
                  style={{ width: `${student.progress.mathSkillsMastered.counting}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Addition Fun</span>
                <span>{student.progress.mathSkillsMastered.addition}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full"
                  style={{ width: `${student.progress.mathSkillsMastered.addition}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span>Subtraction Park</span>
                <span>{student.progress.mathSkillsMastered.subtraction}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-purple-500 h-full rounded-full"
                  style={{ width: `${student.progress.mathSkillsMastered.subtraction}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mastered Letters List Chips */}
        <div>
          <h4 className="text-xs font-black text-slate-500 uppercase mb-2">Mastered Letters List</h4>
          {student.progress.lettersMastered.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No letters mastered yet. Practice in Alphabets module!</p>
          ) : (
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1">
              {student.progress.lettersMastered.map((letter, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-indigo-50 text-indigo-700 font-extrabold text-xs rounded-lg border border-indigo-100"
                >
                  {letter}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Recent Quiz Logs */}
        <div>
          <h4 className="text-xs font-black text-slate-500 uppercase mb-2">Recent Quiz History</h4>
          {student.progress.quizHistory.length === 0 ? (
            <p className="text-xs text-slate-400 italic">No quizzes taken yet.</p>
          ) : (
            <div className="space-y-1.5 max-h-32 overflow-y-auto">
              {student.progress.quizHistory.map((q, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2 bg-slate-50 rounded-xl text-xs font-bold border border-slate-100"
                >
                  <span className="text-slate-700">{q.topic}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 text-[10px]">{q.date}</span>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-md font-black">
                      {q.score} / {q.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Teacher / Parent Notes */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black text-slate-700 uppercase flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-indigo-600" /> Teacher / Parent Assessment Notes:
            </label>
            {isSavedNotes && <span className="text-xs text-emerald-600 font-bold">Saved!</span>}
          </div>
          <textarea
            value={notesInput}
            onChange={(e) => setNotesInput(e.target.value)}
            placeholder="Add comments on student strengths, areas for improvement, or goals..."
            className="w-full h-20 p-3 rounded-xl border border-slate-200 text-xs font-medium focus:border-indigo-600 focus:outline-none"
          />
          <button
            onClick={handleSaveNotes}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl transition"
          >
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );
};
