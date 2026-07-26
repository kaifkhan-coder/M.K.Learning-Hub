import React, { useState, useEffect } from 'react';
import { alphabetList } from '../data/alphabetData';
import { Language, UserProgress } from '../types';
import { translations } from '../data/translations';
import { speakText } from '../utils/speech';
import { playPopSound, playSuccessChime, playWrongSound, playStarEarnedSound } from '../utils/soundEffects';
import { Gamepad2, Sparkles, RefreshCw, Trophy, Volume2, CheckCircle, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MiniGamesModuleProps {
  lang: Language;
  progress: UserProgress;
  onUpdateProgress: (updated: Partial<UserProgress>) => void;
}

export const MiniGamesModule: React.FC<MiniGamesModuleProps> = ({ lang, progress, onUpdateProgress }) => {
  const [activeGame, setActiveGame] = useState<'phonics' | 'balloon' | 'memory' | 'wordBuilder'>('phonics');

  const t = translations[lang] || translations.en;

  // GAME 1: PHONICS MATCH STATE
  const [phonicsIndex, setPhonicsIndex] = useState(0);
  const [phonicsScore, setPhonicsScore] = useState(0);

  // GAME 2: BALLOON POP STATE
  const [balloonTarget, setBalloonTarget] = useState(5);
  const [balloons, setBalloons] = useState<{ id: number; val: number; popped: boolean; color: string }[]>([]);
  const [balloonScore, setBalloonScore] = useState(0);

  // GAME 3: MEMORY MATCH STATE
  const [memoryCards, setMemoryCards] = useState<{ id: number; val: string; flipped: boolean; matched: boolean }[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  // GAME 4: WORD BUILDER STATE
  const [targetWordObj, setTargetWordObj] = useState<{ word: string; emoji: string; letters: string[] }>({
    word: 'CAT',
    emoji: '🐱',
    letters: ['A', 'C', 'T']
  });
  const [spelledLetters, setSpelledLetters] = useState<string[]>([]);

  useEffect(() => {
    initBalloonGame();
    initMemoryGame();
    initWordBuilderGame();
  }, []);

  // INIT BALLOON GAME
  const initBalloonGame = () => {
    const target = Math.floor(Math.random() * 8) + 2;
    setBalloonTarget(target);
    const colors = ['bg-rose-400', 'bg-blue-400', 'bg-amber-400', 'bg-emerald-400', 'bg-purple-400'];
    const newBalloons = Array.from({ length: 6 }, (_, i) => {
      // make sure at least two balloons equal target
      const val = i % 2 === 0 ? target : Math.floor(Math.random() * 10) + 1;
      return {
        id: i,
        val,
        popped: false,
        color: colors[i % colors.length]
      };
    }).sort(() => Math.random() - 0.5);

    setBalloons(newBalloons);
  };

  // INIT MEMORY GAME
  const initMemoryGame = () => {
    const items = ['🍎', '⚽', '🐱', '🐘'];
    const cards = [...items, ...items]
      .sort(() => Math.random() - 0.5)
      .map((val, idx) => ({
        id: idx,
        val,
        flipped: false,
        matched: false
      }));
    setMemoryCards(cards);
    setFlippedCards([]);
  };

  // INIT WORD BUILDER
  const wordList = [
    { word: 'CAT', emoji: '🐱' },
    { word: 'DOG', emoji: '🐶' },
    { word: 'SUN', emoji: '☀️' },
    { word: 'BALL', emoji: '⚽' },
    { word: 'FISH', emoji: '🐟' }
  ];

  const initWordBuilderGame = () => {
    const randomObj = wordList[Math.floor(Math.random() * wordList.length)];
    const letterArr = randomObj.word.split('').sort(() => Math.random() - 0.5);
    setTargetWordObj({
      word: randomObj.word,
      emoji: randomObj.emoji,
      letters: letterArr
    });
    setSpelledLetters([]);
  };

  // HANDLERS
  const handlePhonicsAnswer = (selectedLetter: string) => {
    const current = alphabetList[phonicsIndex];
    if (selectedLetter === current.letterUpper || selectedLetter === current.letterLower) {
      playSuccessChime();
      setPhonicsScore(phonicsScore + 1);
      confetti({ particleCount: 30, spread: 60, origin: { y: 0.6 } });
      speakText(`Correct! ${current.letterUpper} for ${current.wordEn}!`, lang);
      onUpdateProgress({ stars: progress.stars + 2, coins: progress.coins + 3 });

      if (phonicsIndex < alphabetList.length - 1) {
        setPhonicsIndex(phonicsIndex + 1);
      } else {
        setPhonicsIndex(0);
      }
    } else {
      playWrongSound();
      speakText(`Try again! Find letter for ${current.wordEn}`, lang);
    }
  };

  const handlePopBalloon = (id: number, val: number) => {
    playPopSound();
    if (val === balloonTarget) {
      playStarEarnedSound();
      setBalloonScore(balloonScore + 1);
      confetti({ particleCount: 25, spread: 50, origin: { y: 0.6 } });
      onUpdateProgress({ stars: progress.stars + 2, coins: progress.coins + 3 });
      setBalloons((prev) => prev.map((b) => (b.id === id ? { ...b, popped: true } : b)));
    } else {
      playWrongSound();
      speakText(`Pop balloon with target number ${balloonTarget}!`, lang);
    }
  };

  const handleMemoryFlip = (index: number) => {
    if (flippedCards.length === 2 || memoryCards[index].flipped || memoryCards[index].matched) return;

    playPopSound();
    const updated = [...memoryCards];
    updated[index].flipped = true;
    setMemoryCards(updated);

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      const [firstIdx, secondIdx] = newFlipped;
      if (updated[firstIdx].val === updated[secondIdx].val) {
        playSuccessChime();
        updated[firstIdx].matched = true;
        updated[secondIdx].matched = true;
        setMemoryCards(updated);
        setFlippedCards([]);
        onUpdateProgress({ stars: progress.stars + 3, coins: progress.coins + 5 });
      } else {
        setTimeout(() => {
          updated[firstIdx].flipped = false;
          updated[secondIdx].flipped = false;
          setMemoryCards(updated);
          setFlippedCards([]);
        }, 900);
      }
    }
  };

  const handleWordTileClick = (letter: string, tileIdx: number) => {
    playPopSound();
    const newSpelled = [...spelledLetters, letter];
    setSpelledLetters(newSpelled);

    const checkString = newSpelled.join('');
    if (checkString === targetWordObj.word) {
      playSuccessChime();
      confetti({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
      speakText(`Superb! You spelled ${targetWordObj.word}!`, lang);
      onUpdateProgress({ stars: progress.stars + 4, coins: progress.coins + 6 });
    } else if (newSpelled.length >= targetWordObj.word.length) {
      playWrongSound();
      speakText(`Oops! Try again!`, lang);
      setTimeout(() => setSpelledLetters([]), 800);
    }
  };

  const currentPhonics = alphabetList[phonicsIndex];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-rose-400 rounded-3xl p-6 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-2">
            <Gamepad2 className="w-8 h-8" /> Interactive Learning Mini-Games
          </h2>
          <p className="text-purple-100 mt-1 text-sm md:text-base font-medium">
            Reinforce phonics, vocabulary, memory, and math through playful games!
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-2xl backdrop-blur-sm">
          <Flame className="w-5 h-5 text-amber-300" />
          <span className="font-extrabold text-sm">{progress.stars} Stars Earned</span>
        </div>
      </div>

      {/* Game Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => setActiveGame('phonics')}
          className={`p-3.5 rounded-2xl font-black text-xs sm:text-sm text-center border-2 transition ${
            activeGame === 'phonics'
              ? 'bg-purple-600 text-white border-purple-600 shadow-md ring-2 ring-purple-200'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-purple-50'
          }`}
        >
          {t.game1Title}
        </button>
        <button
          onClick={() => setActiveGame('balloon')}
          className={`p-3.5 rounded-2xl font-black text-xs sm:text-sm text-center border-2 transition ${
            activeGame === 'balloon'
              ? 'bg-purple-600 text-white border-purple-600 shadow-md ring-2 ring-purple-200'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-purple-50'
          }`}
        >
          {t.game2Title}
        </button>
        <button
          onClick={() => setActiveGame('memory')}
          className={`p-3.5 rounded-2xl font-black text-xs sm:text-sm text-center border-2 transition ${
            activeGame === 'memory'
              ? 'bg-purple-600 text-white border-purple-600 shadow-md ring-2 ring-purple-200'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-purple-50'
          }`}
        >
          {t.game3Title}
        </button>
        <button
          onClick={() => setActiveGame('wordBuilder')}
          className={`p-3.5 rounded-2xl font-black text-xs sm:text-sm text-center border-2 transition ${
            activeGame === 'wordBuilder'
              ? 'bg-purple-600 text-white border-purple-600 shadow-md ring-2 ring-purple-200'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-purple-50'
          }`}
        >
          {t.game4Title}
        </button>
      </div>

      {/* GAME 1: PHONICS & LETTER MATCH */}
      {activeGame === 'phonics' && (
        <div className="bg-white rounded-3xl p-6 shadow-md border-2 border-slate-100 flex flex-col items-center text-center space-y-6">
          <div className="flex items-center justify-between w-full">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-100 px-3 py-1 rounded-xl">
              Phonics Match
            </span>
            <span className="text-sm font-black text-amber-600 flex items-center gap-1">
              Score: {phonicsScore} ⭐
            </span>
          </div>

          <div className="text-6xl sm:text-8xl p-6 bg-purple-50 rounded-3xl shadow-inner border border-purple-100 animate-bounce">
            {currentPhonics.emoji}
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-slate-800">
            What letter does <span className="text-purple-600">"{currentPhonics.wordEn}"</span> start with?
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-md">
            {[
              currentPhonics.letterUpper,
              String.fromCharCode(65 + ((currentPhonics.letterUpper.charCodeAt(0) - 64) % 26)),
              String.fromCharCode(65 + ((currentPhonics.letterUpper.charCodeAt(0) - 62) % 26)),
              String.fromCharCode(65 + ((currentPhonics.letterUpper.charCodeAt(0) - 60) % 26))
            ]
              .sort(() => Math.random() - 0.5)
              .map((letter, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePhonicsAnswer(letter)}
                  className="py-5 bg-gradient-to-tr from-purple-500 to-pink-500 text-white font-black text-3xl rounded-2xl shadow-md hover:scale-105 active:scale-95 transition"
                >
                  {letter}
                </button>
              ))}
          </div>
        </div>
      )}

      {/* GAME 2: MATH BALLOON POP */}
      {activeGame === 'balloon' && (
        <div className="bg-white rounded-3xl p-6 shadow-md border-2 border-slate-100 flex flex-col items-center text-center space-y-6">
          <div className="flex items-center justify-between w-full">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-600 bg-rose-100 px-3 py-1 rounded-xl">
              Target Number: {balloonTarget}
            </span>
            <button
              onClick={initBalloonGame}
              className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-purple-600"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Next Round
            </button>
          </div>

          <p className="text-base font-extrabold text-slate-700">
            🎈 Pop all balloons with number <span className="text-rose-600 font-black text-xl">{balloonTarget}</span>!
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 w-full py-4 min-h-[220px] items-center">
            {balloons.map((b) => (
              <button
                key={b.id}
                disabled={b.popped}
                onClick={() => handlePopBalloon(b.id, b.val)}
                className={`h-28 rounded-full text-white font-black text-2xl flex flex-col items-center justify-center shadow-lg transition-transform transform active:scale-90 ${
                  b.popped ? 'opacity-20 scale-75 bg-slate-200 text-slate-400 shadow-none' : `${b.color} hover:scale-110`
                }`}
              >
                <span>🎈</span>
                <span>{b.val}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* GAME 3: MEMORY CARDS */}
      {activeGame === 'memory' && (
        <div className="bg-white rounded-3xl p-6 shadow-md border-2 border-slate-100 flex flex-col items-center text-center space-y-6">
          <div className="flex items-center justify-between w-full">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-100 px-3 py-1 rounded-xl">
              Memory Match
            </span>
            <button
              onClick={initMemoryGame}
              className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-blue-600"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reset Cards
            </button>
          </div>

          <div className="grid grid-cols-4 gap-3 max-w-sm mx-auto w-full">
            {memoryCards.map((card, idx) => (
              <button
                key={idx}
                onClick={() => handleMemoryFlip(idx)}
                className={`h-24 rounded-2xl text-3xl font-black flex items-center justify-center transition-all duration-300 shadow ${
                  card.flipped || card.matched
                    ? 'bg-amber-100 border-2 border-amber-300 text-slate-900 rotate-0'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {card.flipped || card.matched ? card.val : '❓'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* GAME 4: WORD BUILDER */}
      {activeGame === 'wordBuilder' && (
        <div className="bg-white rounded-3xl p-6 shadow-md border-2 border-slate-100 flex flex-col items-center text-center space-y-6">
          <div className="flex items-center justify-between w-full">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-100 px-3 py-1 rounded-xl">
              Vocabulary Builder
            </span>
            <button
              onClick={initWordBuilderGame}
              className="flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-emerald-600"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Next Word
            </button>
          </div>

          <div className="text-6xl p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            {targetWordObj.emoji}
          </div>

          {/* Slots */}
          <div className="flex items-center gap-3">
            {targetWordObj.word.split('').map((char, idx) => {
              const filledChar = spelledLetters[idx] || '';
              return (
                <div
                  key={idx}
                  className="w-14 h-16 rounded-2xl border-4 border-dashed border-emerald-300 bg-emerald-50/50 flex items-center justify-center font-black text-2xl text-emerald-800 shadow-inner"
                >
                  {filledChar}
                </div>
              );
            })}
          </div>

          {/* Letter Tiles to pick */}
          <div className="flex items-center gap-3">
            {targetWordObj.letters.map((letter, idx) => (
              <button
                key={idx}
                onClick={() => handleWordTileClick(letter, idx)}
                className="w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-2xl rounded-2xl shadow-md transition transform hover:scale-110 active:scale-95"
              >
                {letter}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
