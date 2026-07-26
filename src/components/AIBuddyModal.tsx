import React, { useState } from 'react';
import { Bot, Send, Sparkles, X, Volume2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { speakText } from '../utils/speech';

interface AIBuddyModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export const AIBuddyModal: React.FC<AIBuddyModalProps> = ({ isOpen, lang, onClose }) => {
  if (!isOpen) return null;

  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text:
        lang === 'hi'
          ? 'नमस्ते विद्यार्थी! 👋 मैं कैफ़ का AI (Kaif AI) हूँ — कैफ़ सर (Kaif sir) द्वारा बनाया गया आपका पर्सनल AI सहायक! मुझसे पूछें कि मुझे किसने बनाया, इस वेबसाइट के बारे में जानें, या गणित और वर्णमाला के बारे में कोई भी प्रश्न पूछें!'
          : lang === 'hinglish'
          ? 'Hello Student! 👋 Main Kaif AI hoon — Kaif sir dwara banaya gaya aapka personal AI assistant!, is website ke features janiye, ya letters aur math ke baare me sawaal poocho!'
          : 'Hello Student! 👋 I am Kaif AI — your personal AI assistant created by Kaif sir! Ask me who created me, learn all about this website, or ask any questions about math and alphabets!'
    }
  ]);

  const t = translations[lang] || translations.en;

  const quickPrompts = [
    { label: '🤖 Who created you?', query: 'Who created you?' },
    { label: '🌐 Tell me about this website', query: 'Tell me all info about this website Kaif\'s Fun Learning Lab' },
    { label: '🔤 How to learn Alphabets?', query: 'How do I learn Alphabets and Phonics on this website?' },
    { label: '🔢 Help me with Math Magic', query: 'How does Math Playground work here?' }
  ];

  const sendMessageWithQuery = async (queryText: string) => {
    if (!queryText.trim() || loading) return;

    const userText = queryText.trim();
    setInputQuery('');
    setMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setLoading(true);

    try {
      const response = await fetch('/api/ai-buddy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userText, lang })
      });

      if (response.ok) {
        const data = await response.json();
        setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
        speakText(data.reply, lang);
      } else {
        throw new Error('Server error');
      }
    } catch (e) {
      const lower = userText.toLowerCase();
      let fallbackReply = `Great question! Did you know that Kaif sir built Kaif's Fun Learning Lab to make learning super fun? Keep practicing!`;
      
      if (lower.includes('create') || lower.includes('made') || lower.includes('who') || lower.includes('creator') || lower.includes('kaif')) {
        fallbackReply = lang === 'hi' 
          ? `मुझे कैफ़ सर (Kaif sir) ने बनाया है! मैं कैफ़ सर का पर्सनल AI सहायक हूँ।` 
          : lang === 'hinglish' 
          ? `Mujhe Kaif sir ne banaya hai! Main Kaif sir ka personal AI assistant hoon!`
          : `I was created by Kaif sir! I am Kaif's AI, built by Kaif sir to help students learn and explore!`;
      } else if (lower.includes('website') || lower.includes('app') || lower.includes('info') || lower.includes('lab')) {
        fallbackReply = lang === 'hi'
          ? `यह कैफ़्स फन लर्निंग लैब है! यहाँ आप वर्णमाला (A-Z), गणित अभ्यास (Math), मिनी-गेम्स, और स्टिकर बोर्ड से सीख सकते हैं!`
          : lang === 'hinglish'
          ? `Yeh Kaif's Fun Learning Lab hai! Yahan aap Alphabets (A-Z), Math Lab, Mini-Games aur Stars se Stickers unlock kar sakte hain!`
          : `This website is Kaif's Fun Learning Lab! Created by Kaif sir, it has Alphabets (A-Z/a-z), Math Magic, Mini-Games, Rewards Sticker Board, and Parent Zone!`;
      }
      
      setMessages((prev) => [...prev, { role: 'assistant', text: fallbackReply }]);
      speakText(fallbackReply, lang);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendMessageWithQuery(inputQuery);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-purple-100 max-w-lg w-full relative flex flex-col h-[520px]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
          <div className="p-3 bg-purple-100 text-purple-700 rounded-2xl">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">{t.aiModalTitle}</h3>
            <p className="text-xs text-slate-500 font-medium">{t.aiModalDesc}</p>
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto space-y-3 p-2 pr-3">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-black shrink-0">
                  🤖
                </div>
              )}
              <div
                className={`p-3.5 rounded-2xl max-w-[80%] text-sm font-semibold leading-relaxed shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-purple-600 text-white rounded-br-none'
                    : 'bg-purple-50 text-slate-800 border border-purple-100 rounded-bl-none'
                }`}
              >
                {msg.text}
                {msg.role === 'assistant' && (
                  <button
                    onClick={() => speakText(msg.text, lang)}
                    className="ml-2 p-1 text-purple-600 hover:text-purple-800 inline-block align-middle"
                    title="Speak"
                  >
                    <Volume2 className="w-4 h-4 inline" />
                  </button>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs font-bold text-purple-600">
              <Sparkles className="w-4 h-4 animate-spin" /> Thinking of a fun story for you...
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-2 px-1 border-t border-slate-100 no-scrollbar">
          {quickPrompts.map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => sendMessageWithQuery(chip.query)}
              disabled={loading}
              className="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 text-[11px] font-extrabold rounded-xl whitespace-nowrap border border-purple-100 transition shrink-0"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="flex items-center gap-2 pt-2 border-t border-slate-100">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder={t.aiAskPlaceholder}
            className="flex-1 px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-purple-600 focus:outline-none text-xs font-bold"
          />
          <button
            type="submit"
            disabled={loading}
            className="p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl shadow transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
