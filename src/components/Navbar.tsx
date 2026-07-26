import React from 'react';
import { Language, UserProgress, StudentProfile } from '../types';
import { translations } from '../data/translations';
import { playPopSound } from '../utils/soundEffects';
import { Bot, Star, Globe, Lock, Gamepad2, Trophy, BookOpen, Calculator, Users } from 'lucide-react';

interface NavbarProps {
  activeTab: 'alphabets' | 'math' | 'homework' | 'miniGames' | 'rewards' | 'parents';
  onTabChange: (tab: 'alphabets' | 'math' | 'homework' | 'miniGames' | 'rewards' | 'parents') => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  progress: UserProgress;
  activeStudent?: StudentProfile;
  pendingHomeworkCount?: number;
  onOpenStudentSelector?: () => void;
  onOpenAIBuddy: () => void;
  onOpenParentGate: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  lang,
  onLanguageChange,
  progress,
  activeStudent,
  pendingHomeworkCount = 0,
  onOpenStudentSelector,
  onOpenAIBuddy,
  onOpenParentGate
}) => {
  const t = translations[lang] || translations.en;

  const handleTabClick = (tab: 'alphabets' | 'math' | 'homework' | 'miniGames' | 'rewards' | 'parents') => {
    playPopSound();
    if (tab === 'parents') {
      onOpenParentGate();
    } else {
      onTabChange(tab);
    }
  };

  return (
    <header className="bg-white/90 backdrop-blur-md sticky top-0 z-40 border-b-2 border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand Name & App Logo */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-tr from-amber-400 via-orange-400 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl shadow-md font-black transform hover:rotate-6 transition">
              🧪
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                {t.appName}
              </h1>
              <p className="text-[11px] font-bold text-slate-400 -mt-0.5">{t.subTitle}</p>
            </div>
          </div>

          {/* Mobile Right Bar: Active Student & AI */}
          <div className="md:hidden flex items-center gap-1.5">
            {activeStudent && onOpenStudentSelector && (
              <button
                onClick={onOpenStudentSelector}
                className="px-2.5 py-1.5 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-xl font-extrabold text-xs flex items-center gap-1"
              >
                <span>{activeStudent.avatarEmoji}</span>
                <span className="max-w-[70px] truncate">{activeStudent.name.split(' ')[0]}</span>
              </button>
            )}

            <button
              onClick={onOpenAIBuddy}
              className="p-2 bg-purple-100 text-purple-700 rounded-xl font-bold text-xs flex items-center gap-1"
            >
              <Bot className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <nav className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto p-1 bg-slate-100/80 rounded-2xl">
          <button
            onClick={() => handleTabClick('alphabets')}
            className={`px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'alphabets' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" /> {t.alphabetsTab}
          </button>

          <button
            onClick={() => handleTabClick('math')}
            className={`px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'math' ? 'bg-white text-blue-600 shadow-md' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator className="w-4 h-4" /> {t.mathTab}
          </button>

          <button
            onClick={() => handleTabClick('homework')}
            className={`px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-1.5 relative ${
              activeTab === 'homework' ? 'bg-white text-orange-600 shadow-md' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-500" /> Homework
            {pendingHomeworkCount > 0 && (
              <span className="px-1.5 py-0.2 bg-rose-500 text-white text-[10px] font-black rounded-full animate-pulse ml-0.5">
                {pendingHomeworkCount}
              </span>
            )}
          </button>

          <button
            onClick={() => handleTabClick('miniGames')}
            className={`px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'miniGames' ? 'bg-white text-purple-600 shadow-md' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Gamepad2 className="w-4 h-4" /> {t.miniGamesTab}
          </button>

          <button
            onClick={() => handleTabClick('rewards')}
            className={`px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'rewards' ? 'bg-white text-amber-600 shadow-md' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Trophy className="w-4 h-4" /> {t.rewardsTab}
          </button>

          <button
            onClick={() => handleTabClick('parents')}
            className={`px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === 'parents' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Lock className="w-3.5 h-3.5" /> Admin Zone
          </button>
        </nav>

        {/* Right Section: Student Selector, Language, Stars & AI */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {/* Student Profile Switcher Badge */}
          {activeStudent && onOpenStudentSelector && (
            <button
              onClick={onOpenStudentSelector}
              className="px-3 py-1.5 bg-gradient-to-r from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 border border-indigo-200 text-indigo-900 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 shadow-xs transition"
              title="Click to switch student profile"
            >
              <span className="text-base">{activeStudent.avatarEmoji}</span>
              <span className="max-w-[100px] truncate">{activeStudent.name.split(' ')[0]}</span>
              <Users className="w-3.5 h-3.5 text-indigo-500 ml-0.5" />
            </button>
          )}

          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl text-xs font-black text-slate-700">
            <Globe className="w-3.5 h-3.5 ml-1 text-slate-400" />
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-2 py-1 rounded-xl transition ${lang === 'en' ? 'bg-white text-indigo-600 shadow-sm' : ''}`}
            >
              EN
            </button>
            <button
              onClick={() => onLanguageChange('hinglish')}
              className={`px-2 py-1 rounded-xl transition ${lang === 'hinglish' ? 'bg-white text-indigo-600 shadow-sm' : ''}`}
            >
              Hinglish
            </button>
            <button
              onClick={() => onLanguageChange('hi')}
              className={`px-2 py-1 rounded-xl transition ${lang === 'hi' ? 'bg-white text-indigo-600 shadow-sm' : ''}`}
            >
              हिंदी
            </button>
          </div>

          {/* Stars Pill */}
          <div className="flex items-center gap-1 bg-amber-100 text-amber-900 px-3 py-1.5 rounded-2xl text-xs font-black shadow-sm">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>{progress.stars}</span>
          </div>

          {/* AI Buddy Button */}
          <button
            onClick={onOpenAIBuddy}
            className="px-3.5 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-extrabold text-xs rounded-2xl shadow transition flex items-center gap-1.5"
          >
            <Bot className="w-4 h-4" /> {t.aiBuddyBtn}
          </button>
        </div>
      </div>
    </header>
  );
};

