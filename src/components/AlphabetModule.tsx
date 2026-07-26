import React, { useState } from 'react';
import { alphabetList } from '../data/alphabetData';
import { AlphabetItem, Language, UserProgress } from '../types';
import { translations } from '../data/translations';
import { speakLetter, speakText } from '../utils/speech';
import { playPopSound, playStarEarnedSound } from '../utils/soundEffects';
import { TracingCanvas } from './TracingCanvas';
import { Volume2, Star, CheckCircle, Sparkles, BookOpen } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AlphabetModuleProps {
  lang: Language;
  progress: UserProgress;
  onUpdateProgress: (updated: Partial<UserProgress>) => void;
}

export const AlphabetModule: React.FC<AlphabetModuleProps> = ({ lang, progress, onUpdateProgress }) => {
  const [selectedLetter, setSelectedLetter] = useState<AlphabetItem>(alphabetList[0]);
  const [filter, setFilter] = useState<'all' | 'vowel' | 'consonant' | 'mastered'>('all');
  const [activeCaseFilter, setActiveCaseFilter] = useState<'dual' | 'upper' | 'lower'>('dual');

  const t = translations[lang] || translations.en;

  const filteredList = alphabetList.filter((item) => {
    if (filter === 'vowel') return item.category === 'vowel';
    if (filter === 'consonant') return item.category === 'consonant';
    if (filter === 'mastered') return progress.lettersMastered.includes(item.id);
    return true;
  });

  const getWordByLang = (item: AlphabetItem) => {
    if (lang === 'hi') return item.wordHi;
    if (lang === 'hinglish') return item.wordHinglish;
    return item.wordEn;
  };

  const getFactByLang = (item: AlphabetItem) => {
    if (lang === 'hi') return item.funFactHi;
    if (lang === 'hinglish') return item.funFactHinglish;
    return item.funFactEn;
  };

  const handleSelectLetter = (item: AlphabetItem) => {
    playPopSound();
    setSelectedLetter(item);
    speakLetter(item.letterUpper, getWordByLang(item), lang);
  };

  const toggleMastered = (item: AlphabetItem) => {
    const isMastered = progress.lettersMastered.includes(item.id);
    let newMastered: string[];

    if (isMastered) {
      newMastered = progress.lettersMastered.filter((id) => id !== item.id);
      onUpdateProgress({ lettersMastered: newMastered });
    } else {
      newMastered = [...progress.lettersMastered, item.id];
      playStarEarnedSound();
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
      onUpdateProgress({
        lettersMastered: newMastered,
        stars: progress.stars + 2,
        coins: progress.coins + 5
      });
      speakText(`Awesome! Letter ${item.letterUpper} marked as learned! Plus 2 stars!`, lang);
    }
  };

  const isSelectedMastered = progress.lettersMastered.includes(selectedLetter.id);

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 rounded-3xl p-6 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-2">
            <span>🔤</span> {t.upperAndLower}
          </h2>
          <p className="text-amber-100 mt-1 text-sm md:text-base font-medium">
            Tap any letter to listen, practice tracing, and learn words!
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 bg-white/20 p-1.5 rounded-2xl backdrop-blur-sm">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs md:text-sm font-bold transition ${
              filter === 'all' ? 'bg-white text-orange-600 shadow' : 'text-white hover:bg-white/10'
            }`}
          >
            {t.allLetters} ({alphabetList.length})
          </button>
          <button
            onClick={() => setFilter('vowel')}
            className={`px-3 py-1.5 rounded-xl text-xs md:text-sm font-bold transition ${
              filter === 'vowel' ? 'bg-white text-orange-600 shadow' : 'text-white hover:bg-white/10'
            }`}
          >
            {t.vowels} (5)
          </button>
          <button
            onClick={() => setFilter('consonant')}
            className={`px-3 py-1.5 rounded-xl text-xs md:text-sm font-bold transition ${
              filter === 'consonant' ? 'bg-white text-orange-600 shadow' : 'text-white hover:bg-white/10'
            }`}
          >
            {t.consonants} (21)
          </button>
          <button
            onClick={() => setFilter('mastered')}
            className={`px-3 py-1.5 rounded-xl text-xs md:text-sm font-bold transition flex items-center gap-1 ${
              filter === 'mastered' ? 'bg-white text-orange-600 shadow' : 'text-white hover:bg-white/10'
            }`}
          >
            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" /> {progress.lettersMastered.length}
          </button>
        </div>
      </div>

      {/* Main Grid & Selected Letter Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: A to Z Letter Grid */}
        <div className="lg:col-span-6 bg-white p-5 rounded-3xl shadow-md border-2 border-slate-100 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-bold text-slate-600 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-500" /> Select Letter
            </span>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600">
              <button
                onClick={() => setActiveCaseFilter('dual')}
                className={`px-2 py-1 rounded-lg ${activeCaseFilter === 'dual' ? 'bg-white shadow text-indigo-600' : ''}`}
              >
                Aa
              </button>
              <button
                onClick={() => setActiveCaseFilter('upper')}
                className={`px-2 py-1 rounded-lg ${activeCaseFilter === 'upper' ? 'bg-white shadow text-indigo-600' : ''}`}
              >
                A
              </button>
              <button
                onClick={() => setActiveCaseFilter('lower')}
                className={`px-2 py-1 rounded-lg ${activeCaseFilter === 'lower' ? 'bg-white shadow text-indigo-600' : ''}`}
              >
                a
              </button>
            </div>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5 max-h-[460px] overflow-y-auto p-1 pr-2">
            {filteredList.map((item) => {
              const isSelected = selectedLetter.id === item.id;
              const isMastered = progress.lettersMastered.includes(item.id);

              let displayText = `${item.letterUpper} ${item.letterLower}`;
              if (activeCaseFilter === 'upper') displayText = item.letterUpper;
              if (activeCaseFilter === 'lower') displayText = item.letterLower;

              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectLetter(item)}
                  className={`relative flex flex-col items-center justify-center p-2.5 rounded-2xl border-2 font-black transition-all transform hover:scale-105 ${
                    isSelected
                      ? 'border-orange-500 bg-orange-50 text-orange-600 shadow-md ring-2 ring-orange-200'
                      : 'border-slate-200 bg-slate-50/80 text-slate-800 hover:border-amber-300 hover:bg-amber-50'
                  }`}
                >
                  <span className="text-lg sm:text-xl">{displayText}</span>
                  <span className="text-xs">{item.emoji}</span>

                  {isMastered && (
                    <div className="absolute -top-1.5 -right-1.5 bg-amber-400 text-white rounded-full p-0.5 shadow">
                      <Star className="w-3 h-3 fill-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Detailed Card & Tracing Studio */}
        <div className="lg:col-span-6 bg-gradient-to-br from-indigo-50/80 via-purple-50/50 to-pink-50/80 p-6 rounded-3xl shadow-md border-2 border-indigo-100 flex flex-col justify-between space-y-5">
          {/* Main Display Head */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-md">
                {selectedLetter.letterUpper} {selectedLetter.letterLower}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700">
                    {selectedLetter.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Phonics: {selectedLetter.phonics}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-slate-800 mt-1 flex items-center gap-2">
                  <span>{selectedLetter.emoji}</span> {getWordByLang(selectedLetter)}
                </h3>
              </div>
            </div>

            <div className="flex flex-col gap-2 w-full sm:w-auto">
              <button
                onClick={() => speakLetter(selectedLetter.letterUpper, getWordByLang(selectedLetter), lang)}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold text-sm rounded-xl shadow transition"
              >
                <Volume2 className="w-4 h-4" /> {t.listenLetter}
              </button>

              <button
                onClick={() => toggleMastered(selectedLetter)}
                className={`flex items-center justify-center gap-1.5 px-4 py-2 font-bold text-xs rounded-xl shadow transition ${
                  isSelectedMastered
                    ? 'bg-emerald-500 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {isSelectedMastered ? (
                  <>
                    <CheckCircle className="w-4 h-4" /> {t.mastered}
                  </>
                ) : (
                  <>
                    <Star className="w-4 h-4 fill-amber-300 text-amber-300" /> {t.markAsMastered}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Tracing Canvas */}
          <TracingCanvas
            letterUpper={selectedLetter.letterUpper}
            letterLower={selectedLetter.letterLower}
            lang={lang}
          />

          {/* Fun Fact Card */}
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wide">
                {t.funFact}
              </h4>
              <p className="text-sm font-semibold text-amber-950 mt-0.5">
                {getFactByLang(selectedLetter)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
