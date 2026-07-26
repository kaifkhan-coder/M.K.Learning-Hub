import React, { useState } from 'react';
import { mathQuestionsList } from '../data/mathData';
import { MathCategory, MathQuestion, Language, UserProgress } from '../types';
import { translations } from '../data/translations';
import { playEncouragement, speakText } from '../utils/speech';
import { playPopSound, playSuccessChime, playWrongSound } from '../utils/soundEffects';
import { Sparkles, Trophy, CheckCircle, HelpCircle, ArrowRight, RefreshCw, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MathModuleProps {
  lang: Language;
  progress: UserProgress;
  onUpdateProgress: (updated: Partial<UserProgress>) => void;
}

export const MathModule: React.FC<MathModuleProps> = ({ lang, progress, onUpdateProgress }) => {
  const [selectedCategory, setSelectedCategory] = useState<MathCategory>('counting');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [countedItems, setCountedItems] = useState<number[]>([]);

  const t = translations[lang] || translations.en;

  const questionsInCategory = mathQuestionsList.filter((q) => q.category === selectedCategory);
  const currentQuestion: MathQuestion = questionsInCategory[currentIndex] || questionsInCategory[0];

  const getQuestionText = (q: MathQuestion) => {
    if (lang === 'hi') return q.questionHi;
    if (lang === 'hinglish') return q.questionHinglish;
    return q.questionEn;
  };

  const getExplanationText = (q: MathQuestion) => {
    if (lang === 'hi') return q.explanationHi;
    if (lang === 'hinglish') return q.explanationHinglish;
    return q.explanationEn;
  };

  const handleCategoryChange = (cat: MathCategory) => {
    playPopSound();
    setSelectedCategory(cat);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCountedItems([]);
  };

  const handleItemTap = (idx: number) => {
    if (countedItems.includes(idx)) return;
    playPopSound();
    const newCount = [...countedItems, idx];
    setCountedItems(newCount);
    speakText(`${newCount.length}`, lang, 1.1);
  };

  const handleSelectAnswer = (option: number | string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    const isCorrect = option === currentQuestion.correctAnswer;

    if (isCorrect) {
      playSuccessChime();
      confetti({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
      playEncouragement(true, lang);

      // Reward stars & update accuracy stats
      const currentCatMastery = progress.mathSkillsMastered[selectedCategory] || 50;
      onUpdateProgress({
        stars: progress.stars + 3,
        coins: progress.coins + 5,
        mathSkillsMastered: {
          ...progress.mathSkillsMastered,
          [selectedCategory]: Math.min(100, currentCatMastery + 5)
        }
      });
    } else {
      playWrongSound();
      playEncouragement(false, lang);
    }
  };

  const handleNext = () => {
    playPopSound();
    setSelectedOption(null);
    setIsAnswered(false);
    setCountedItems([]);
    if (currentIndex < questionsInCategory.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0); // loop
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-500 via-teal-400 to-emerald-500 rounded-3xl p-6 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-2">
            <span>🔢</span> {t.mathTitle}
          </h2>
          <p className="text-blue-100 mt-1 text-sm md:text-base font-medium">
            Count objects, add & subtract balloons, explore shapes, and earn stars!
          </p>
        </div>

        <div className="bg-white/20 px-4 py-2 rounded-2xl backdrop-blur-sm flex items-center gap-3">
          <Trophy className="w-6 h-6 text-amber-300" />
          <div>
            <div className="text-xs text-blue-100 uppercase font-bold">Math Stars</div>
            <div className="text-lg font-black">{progress.stars} ⭐</div>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {(['counting', 'addition', 'subtraction', 'shapes', 'sequences'] as MathCategory[]).map((cat) => {
          const isActive = selectedCategory === cat;
          let label = t.mathCategoryCounting;
          if (cat === 'addition') label = t.mathCategoryAddition;
          if (cat === 'subtraction') label = t.mathCategorySubtraction;
          if (cat === 'shapes') label = t.mathCategoryShapes;
          if (cat === 'sequences') label = t.mathCategorySequences;

          return (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`p-3.5 rounded-2xl font-black text-xs sm:text-sm text-center border-2 transition-all transform hover:scale-105 ${
                isActive
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-blue-200'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      {currentQuestion && (
        <div className="bg-white rounded-3xl p-6 shadow-md border-2 border-slate-100 space-y-6">
          {/* Question Title & Audio Speaker */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="p-3 bg-amber-100 text-amber-700 rounded-2xl text-2xl font-black shadow-sm">
                Q{currentIndex + 1}
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-800 leading-snug">
                  {getQuestionText(currentQuestion)}
                </h3>
                <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">
                  Category: {selectedCategory} • Tap objects below to count!
                </p>
              </div>
            </div>

            <button
              onClick={() => speakText(getQuestionText(currentQuestion), lang)}
              className="p-3 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-2xl transition shrink-0"
              title="Listen Question"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          {/* Visual Interactive Items Display */}
          {currentQuestion.visualItems && currentQuestion.visualItems.length > 0 && (
            <div className="bg-gradient-to-r from-amber-50/80 to-blue-50/80 p-6 rounded-2xl border-2 border-dashed border-blue-200 flex flex-wrap items-center justify-center gap-3 min-h-[120px]">
              {currentQuestion.visualItems.map((item, idx) => {
                const isOperator = item === '+' || item === '-';
                const isTapped = countedItems.includes(idx);

                if (isOperator) {
                  return (
                    <span key={idx} className="text-3xl font-black text-blue-600 px-2">
                      {item}
                    </span>
                  );
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleItemTap(idx)}
                    className={`text-4xl sm:text-5xl p-2 rounded-2xl transition-transform transform active:scale-95 hover:scale-110 ${
                      isTapped ? 'bg-amber-300 shadow-lg scale-110 ring-4 ring-amber-400' : 'bg-white shadow-sm hover:shadow'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          )}

          {/* Options Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === option;
              const isCorrectOption = option === currentQuestion.correctAnswer;

              let btnStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50 hover:border-blue-300';

              if (isAnswered) {
                if (isCorrectOption) {
                  btnStyle = 'bg-emerald-500 text-white border-emerald-500 shadow-md ring-4 ring-emerald-200';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-500 text-white border-rose-500 shadow';
                } else {
                  btnStyle = 'bg-slate-100 text-slate-400 border-slate-200 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleSelectAnswer(option)}
                  className={`py-4 px-6 rounded-2xl font-black text-xl sm:text-2xl border-2 transition-all transform hover:scale-105 flex items-center justify-center gap-2 ${btnStyle}`}
                >
                  {option}
                  {isAnswered && isCorrectOption && <CheckCircle className="w-6 h-6 fill-white text-emerald-500" />}
                </button>
              );
            })}
          </div>

          {/* Answer Feedback & Explanation */}
          {isAnswered && (
            <div
              className={`p-5 rounded-2xl border-2 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in ${
                selectedOption === currentQuestion.correctAnswer
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-amber-500 shrink-0" />
                <div>
                  <h4 className="font-extrabold text-base">
                    {selectedOption === currentQuestion.correctAnswer ? t.correct : t.wrong}
                  </h4>
                  <p className="text-sm font-semibold mt-0.5">{getExplanationText(currentQuestion)}</p>
                </div>
              </div>

              <button
                onClick={handleNext}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-xl shadow-md flex items-center gap-2 transition shrink-0"
              >
                {t.nextQuestion}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
