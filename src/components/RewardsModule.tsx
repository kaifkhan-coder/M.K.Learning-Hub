import React, { useState } from 'react';
import { availableStickersList } from '../data/rewardsData';
import { Sticker, Language, UserProgress } from '../types';
import { translations } from '../data/translations';
import { playPopSound, playStarEarnedSound, playSuccessChime } from '../utils/soundEffects';
import { speakText } from '../utils/speech';
import { Trophy, Star, Lock, Sparkles, ShoppingBag, Palette, Trash2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface RewardsModuleProps {
  lang: Language;
  progress: UserProgress;
  onUpdateProgress: (updated: Partial<UserProgress>) => void;
}

export const RewardsModule: React.FC<RewardsModuleProps> = ({ lang, progress, onUpdateProgress }) => {
  const [activeTab, setActiveTab] = useState<'board' | 'shop'>('board');
  const [selectedTheme, setSelectedTheme] = useState<'jungle' | 'space' | 'underwater' | 'magic'>(
    progress.stickerBoardTheme || 'space'
  );

  const t = translations[lang] || translations.en;

  const handleUnlockSticker = (sticker: Sticker) => {
    if (progress.stars < sticker.costStars) {
      playPopSound();
      speakText(`Earn ${sticker.costStars - progress.stars} more stars to unlock ${sticker.nameEn}!`, lang);
      return;
    }

    playStarEarnedSound();
    confetti({ particleCount: 50, spread: 80, origin: { y: 0.6 } });
    speakText(`Congratulations! You unlocked ${sticker.nameEn}!`, lang);

    const updatedUnlocked = [...progress.unlockedStickerIds, sticker.id];
    onUpdateProgress({
      stars: progress.stars - sticker.costStars,
      unlockedStickerIds: updatedUnlocked
    });
  };

  const handlePlaceStickerOnBoard = (stickerId: string) => {
    playPopSound();
    const randomX = Math.floor(Math.random() * 60) + 15;
    const randomY = Math.floor(Math.random() * 50) + 20;

    const newPlaced = [
      ...progress.placedStickers,
      {
        id: 'p_' + Date.now(),
        stickerId,
        x: randomX,
        y: randomY
      }
    ];

    onUpdateProgress({ placedStickers: newPlaced });
  };

  const handleClearBoard = () => {
    playPopSound();
    onUpdateProgress({ placedStickers: [] });
  };

  const handleThemeChange = (theme: 'jungle' | 'space' | 'underwater' | 'magic') => {
    playPopSound();
    setSelectedTheme(theme);
    onUpdateProgress({ stickerBoardTheme: theme });
  };

  const themeBackgrounds = {
    space: 'bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 border-indigo-500 text-white',
    jungle: 'bg-gradient-to-br from-emerald-800 via-teal-900 to-green-950 border-emerald-500 text-white',
    underwater: 'bg-gradient-to-br from-cyan-800 via-blue-900 to-sky-950 border-cyan-500 text-white',
    magic: 'bg-gradient-to-br from-pink-800 via-purple-900 to-rose-950 border-pink-500 text-white'
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500 rounded-3xl p-6 text-slate-950 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold flex items-center gap-2">
            <Trophy className="w-8 h-8 text-amber-900" /> {t.stickerAlbum}
          </h2>
          <p className="text-amber-950 mt-1 text-sm md:text-base font-semibold">
            Earn stars in math & letters to unlock cool stickers and decorate your dream board!
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white/80 p-3 rounded-2xl shadow-sm">
          <div className="flex items-center gap-1.5 font-black text-amber-700">
            <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
            <span className="text-xl">{progress.stars}</span>
          </div>
          <div className="w-px h-6 bg-slate-300" />
          <div className="flex items-center gap-1.5 font-black text-indigo-700">
            <span>🔥</span>
            <span className="text-lg">{progress.streakDays} Day Streak</span>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setActiveTab('board')}
          className={`flex-1 p-3.5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 border-2 transition ${
            activeTab === 'board'
              ? 'bg-amber-400 text-slate-900 border-amber-400 shadow-md'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
          }`}
        >
          <Palette className="w-5 h-5" /> {t.stickerAlbum}
        </button>
        <button
          onClick={() => setActiveTab('shop')}
          className={`flex-1 p-3.5 rounded-2xl font-black text-sm flex items-center justify-center gap-2 border-2 transition ${
            activeTab === 'shop'
              ? 'bg-amber-400 text-slate-900 border-amber-400 shadow-md'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
          }`}
        >
          <ShoppingBag className="w-5 h-5" /> {t.unlockStickers} ({availableStickersList.length})
        </button>
      </div>

      {/* TAB 1: INTERACTIVE STICKER BOARD */}
      {activeTab === 'board' && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase">{t.changeTheme}:</span>
              {(['space', 'jungle', 'underwater', 'magic'] as const).map((thm) => (
                <button
                  key={thm}
                  onClick={() => handleThemeChange(thm)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold capitalize transition ${
                    selectedTheme === thm ? 'bg-indigo-600 text-white shadow' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {thm}
                </button>
              ))}
            </div>

            <button
              onClick={handleClearBoard}
              className="px-3 py-1.5 bg-rose-100 text-rose-700 hover:bg-rose-200 rounded-xl text-xs font-bold flex items-center gap-1 transition"
            >
              <Trash2 className="w-3.5 h-3.5" /> {t.clearBoard}
            </button>
          </div>

          {/* Interactive Canvas Board */}
          <div
            className={`relative w-full h-[360px] sm:h-[420px] rounded-3xl border-4 p-4 shadow-xl overflow-hidden transition-all duration-500 ${themeBackgrounds[selectedTheme]}`}
          >
            <p className="text-xs font-bold opacity-75 text-center">
              ✨ Tap unlocked stickers below to add them to your {selectedTheme} board!
            </p>

            {/* Placed Stickers rendered */}
            {progress.placedStickers.map((ps) => {
              const stickerData = availableStickersList.find((s) => s.id === ps.stickerId);
              if (!stickerData) return null;
              return (
                <div
                  key={ps.id}
                  style={{ left: `${ps.x}%`, top: `${ps.y}%` }}
                  className="absolute text-5xl sm:text-6xl cursor-pointer hover:scale-125 transition-transform animate-fade-in filter drop-shadow-lg select-none"
                >
                  {stickerData.emoji}
                </div>
              );
            })}
          </div>

          {/* Unlocked Sticker Tray */}
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">
              Tap sticker to place on board:
            </h4>

            <div className="flex flex-wrap items-center gap-3">
              {availableStickersList
                .filter((s) => progress.unlockedStickerIds.includes(s.id))
                .map((sticker) => (
                  <button
                    key={sticker.id}
                    onClick={() => handlePlaceStickerOnBoard(sticker.id)}
                    className="p-3 bg-amber-50 hover:bg-amber-100 border-2 border-amber-200 rounded-2xl flex items-center gap-2 transition transform hover:scale-105 active:scale-95 shadow-sm"
                  >
                    <span className="text-3xl">{sticker.emoji}</span>
                    <span className="text-xs font-bold text-slate-800">{sticker.nameEn}</span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STICKER SHOP */}
      {activeTab === 'shop' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableStickersList.map((sticker) => {
            const isUnlocked = progress.unlockedStickerIds.includes(sticker.id);
            const canAfford = progress.stars >= sticker.costStars;

            return (
              <div
                key={sticker.id}
                className={`bg-white p-5 rounded-3xl border-2 shadow-sm flex flex-col justify-between space-y-4 ${
                  isUnlocked ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-100'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center text-4xl shadow-inner">
                    {sticker.emoji}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-lg">{sticker.nameEn}</h4>
                    <p className="text-xs text-slate-500 font-medium">{sticker.descriptionEn}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1 font-black text-amber-600 text-sm">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                    <span>{sticker.costStars} Stars</span>
                  </div>

                  {isUnlocked ? (
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Unlocked
                    </span>
                  ) : (
                    <button
                      onClick={() => handleUnlockSticker(sticker)}
                      className={`px-4 py-2 text-xs font-extrabold rounded-xl shadow transition flex items-center gap-1.5 ${
                        canAfford
                          ? 'bg-amber-400 hover:bg-amber-500 text-slate-900 shadow'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <Lock className="w-3.5 h-3.5" /> Unlock
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
