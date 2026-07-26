import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for Gemini AI Buddy
  app.post('/api/ai-buddy', async (req, res) => {
    try {
      const { query, lang } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        const lowerQuery = (query || '').toLowerCase();
        let fallback = `Hi! I am Kaif's AI, your learning assistant! In Kaif's Fun Learning Lab, you can learn Alphabets, Math, play Mini-Games, and earn Stars!`;
        
        if (lowerQuery.includes('create') || lowerQuery.includes('made') || lowerQuery.includes('who') || lowerQuery.includes('owner') || lowerQuery.includes('developer') || lowerQuery.includes('kaif')) {
          if (lang === 'hi') {
            fallback = `मुझे कैफ़ सर (Kaif sir) ने बनाया है! मैं कैफ़ सर का AI सहायक हूँ और आपके सभी प्रश्नों के उत्तर देने के लिए यहाँ हूँ। 🤖✨`;
          } else if (lang === 'hinglish') {
            fallback = `Mujhe Kaif sir ne banaya hai! Main Kaif sir ka personal AI assistant hoon aur aapki padhai me help karta hoon! 🤖✨`;
          } else {
            fallback = `I was created by Kaif sir! I am Kaif's AI, built by Kaif sir to talk to students and help you learn alphabets, math, and games! 🤖✨`;
          }
        } else if (lowerQuery.includes('website') || lowerQuery.includes('app') || lowerQuery.includes('info') || lowerQuery.includes('about') || lowerQuery.includes('feature')) {
          if (lang === 'hi') {
            fallback = `यह "Kaif's Fun Learning Lab" वेबसाइट है! यहाँ आप वर्णमाला (A-Z), गणित अभ्यास (Math), मिनी-गेम्स, और स्टिकर बोर्ड से सीख सकते हैं! 🌟`;
          } else if (lang === 'hinglish') {
            fallback = `Yeh "Kaif's Fun Learning Lab" website hai! Yahan aap Alphabets (A-Z), Math Lab, Mini-Games aur Stars se Stickers unlock kar sakte hain! 🌟`;
          } else {
            fallback = `This website is "Kaif's Fun Learning Lab"! It features interactive Alphabets (A-Z / a-z), Math Lab (Counting, Addition, Subtraction), Mini-Games, Rewards Sticker Board, and Parent Zone Analytics! 🌟`;
          }
        } else {
          if (lang === 'hi') {
            fallback = `"${query}" के बारे में मज़ेदार सवाल! अक्षर और गणित की पढ़ाई बहुत ही मजेदार होती है। रोज अभ्यास करें! ⭐`;
          } else if (lang === 'hinglish') {
            fallback = `"${query}" par kitna badhiya sawal poocha! Kaif's Fun Learning Lab me roz naye letters aur numbers sikho! ⭐`;
          }
        }
        return res.json({ reply: fallback });
      }

      const ai = new GoogleGenAI({ apiKey });
      const systemPrompt = `You are "Kaif's AI", a friendly, ultra-playful personal AI assistant for students in "Kaif's Fun Learning Lab".

CRITICAL RULES:
1. Creator: If anyone asks who created you, who made you, or who built this AI/website, you MUST explicitly answer that you were created by "Kaif sir".
2. Website Information: You are an expert on "Kaif's Fun Learning Lab" created by Kaif sir:
   - 🔤 Alphabets Adventure: Uppercase & Lowercase (A-Z / a-z), Vowels & Consonants, Phonics audio pronunciation, fun facts, and letter tracing!
   - 🔢 Math Playground: Visual Counting Garden, Addition Fun, Subtraction Park, Shapes Explorer, and Number Order Quizzes!
   - 🎮 Mini-Games: Phonics Picture Match, Math Balloon Pop, Memory Card Flip, and Word Builder!
   - 🏆 Rewards & Sticker Board: Earn stars & coins by practicing, unlock stickers in the shop, and decorate custom boards!
   - 📊 Parent Zone: Parent PIN verification, total practice time tracking, skill mastery percentages, and bonus star rewards!
   - 🌐 Multilingual: Supports English, Hinglish (Hindi in English script), and Hindi Devanagari with speech audio!
3. Tone: Always speak directly to the student in a warm, enthusiastic, kid-friendly tone with emojis. Keep responses concise (1 to 3 sentences).
User language preference: ${lang} (en = English, hinglish = Hindi in Roman script, hi = Hindi Devanagari).`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `${systemPrompt}\nStudent Question: ${query}`
      });

      const replyText = response.text || 'Awesome learning question! Keep shining bright!';
      return res.json({ reply: replyText });
    } catch (error) {
      console.error('AI Buddy API Error:', error);
      return res.status(500).json({
        reply: 'Oops! My AI brain had a little sparkle, but you are doing amazing! Try asking again!'
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
