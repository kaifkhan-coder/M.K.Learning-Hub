import { Language } from '../types';

let synth: SpeechSynthesis | null = typeof window !== 'undefined' ? window.speechSynthesis : null;

export const speakText = (text: string, lang: Language = 'en', rate: number = 0.9) => {
  if (!synth) return;

  // Cancel any ongoing speech
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate; // Slightly slower for clear kid listening
  utterance.pitch = 1.1; // Friendly pitch

  // Set language voice preference
  const voices = synth.getVoices();
  
  if (lang === 'hi') {
    const hindiVoice = voices.find(v => v.lang.includes('hi') || v.lang.includes('HI'));
    if (hindiVoice) utterance.voice = hindiVoice;
    utterance.lang = 'hi-IN';
  } else if (lang === 'hinglish') {
    // Hinglish uses Indian English or Hindi voice
    const inVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('hi-IN'));
    if (inVoice) utterance.voice = inVoice;
    utterance.lang = 'en-IN';
  } else {
    // English
    const enVoice = voices.find(v => v.lang.startsWith('en'));
    if (enVoice) utterance.voice = enVoice;
    utterance.lang = 'en-US';
  }

  synth.speak(utterance);
};

export const speakLetter = (letter: string, word: string, lang: Language) => {
  let textToSpeak = '';
  if (lang === 'hi') {
    textToSpeak = `${letter} ... ${letter} से ${word}`;
  } else if (lang === 'hinglish') {
    textToSpeak = `${letter} for ${word}... ${letter} se ${word}`;
  } else {
    textToSpeak = `${letter}... ${letter} as in ${word}`;
  }
  speakText(textToSpeak, lang, 0.85);
};

export const playEncouragement = (isCorrect: boolean, lang: Language) => {
  if (isCorrect) {
    const correctPhrases = {
      en: ['Super job!', 'Awesome!', 'Brilliant math star!', 'You got it right!'],
      hinglish: ['Bahut badhiya!', 'Shabash!', 'Sahi jawab!', 'Wah! Kya baat hai!'],
      hi: ['बहुत बढ़िया!', 'शाबाश!', 'सही जवाब!', 'वाह! शानदार!']
    };
    const phrases = correctPhrases[lang] || correctPhrases.en;
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    speakText(randomPhrase, lang, 1.0);
  } else {
    const tryAgainPhrases = {
      en: ['Nice try! Give it another shot!', 'Oops, try again!'],
      hinglish: ['Koi baat nahi! Fir se try karo!', 'Sahi number dhundo!'],
      hi: ['कोई बात नहीं! फिर से कोशिश करो!', 'दोबारा प्रयास करें!']
    };
    const phrases = tryAgainPhrases[lang] || tryAgainPhrases.en;
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    speakText(randomPhrase, lang, 0.95);
  }
};
