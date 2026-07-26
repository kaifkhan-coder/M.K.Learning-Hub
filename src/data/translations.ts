import { Language } from '../types';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    appName: "Kaif's Fun Learning Lab",
    subTitle: "Interactive Alphabets, Math Games & Colorful Rewards!",
    alphabetsTab: "🔤 Alphabets",
    mathTab: "🔢 Math Lab",
    miniGamesTab: "🎮 Mini-Games",
    rewardsTab: "🏆 Rewards & Board",
    parentsTab: "📊 Parent Zone",
    aiBuddyBtn: "🤖 Kaif's AI",
    
    // Header & Stats
    stars: "Stars",
    coins: "Coins",
    streak: "Day Streak",
    langSelect: "Language",
    
    // Alphabets
    upperAndLower: "Uppercase & Lowercase (A-Z / a-z)",
    vowels: "Vowels",
    consonants: "Consonants",
    allLetters: "All Letters",
    listenLetter: "🔊 Listen Letter",
    phonicsSound: "Phonics Sound",
    funFact: "Did You Know?",
    traceLetter: "✍️ Trace Letter",
    mastered: "Mastered!",
    markAsMastered: "Mark as Learned ⭐",

    // Math
    mathTitle: "Interactive Math Playground",
    mathCategoryCounting: "🍎 Counting Garden",
    mathCategoryAddition: "➕ Addition Fun",
    mathCategorySubtraction: "➖ Subtraction Park",
    mathCategoryShapes: "📐 Shape Explorer",
    mathCategorySequences: "🔢 Number Order",
    startQuiz: "🚀 Start Quick Math Quiz",
    correct: "Correct! 🎉",
    wrong: "Oops! Try again 🌟",
    nextQuestion: "Next Question ➡️",

    // Mini-Games
    game1Title: "🔤 Phonics Letter Match",
    game1Desc: "Match the picture with the correct letter!",
    game2Title: "🎈 Math Balloon Pop",
    game2Desc: "Pop balloons that equal the target number!",
    game3Title: "🃏 Memory Card Flip",
    game3Desc: "Find matching letter or counting pairs!",
    game4Title: "✏️ Word Builder",
    game4Desc: "Spell the word using cute letter tiles!",

    // Rewards
    stickerAlbum: "🎨 Interactive Sticker Album",
    unlockStickers: "🛒 Sticker Shop",
    placeStickers: "Drag or click stickers to customize your board!",
    clearBoard: "Clear Board",
    changeTheme: "Change Theme",
    buySticker: "Unlock for",

    // Parents
    parentLockTitle: "🔒 Parent Verification",
    parentLockDesc: "Solve this simple problem to enter Parent Zone:",
    enterPin: "Or enter PIN:",
    verifyBtn: "Unlock Parent Zone",
    parentDashboardTitle: "📊 Parent Progress Dashboard",
    childProgressOverview: "Learning Milestones Overview",
    totalLearnedTime: "Total Minutes Practiced",
    alphabetMastery: "Alphabet Mastery (A-Z & a-z)",
    mathMastery: "Math Skills Accuracy",
    quizHistory: "Recent Quiz Logs",
    resetProgress: "Reset Progress",

    // AI Buddy
    aiModalTitle: "🤖 Kaif's AI (Personal Assistant)",
    aiModalDesc: "Created by Kaif sir • Ask me who created me or about this website!",
    aiAskPlaceholder: "Ask Kaif's AI (e.g., Who created you? Tell me about this website...)",
    send: "Ask Kaif's AI"
  },
  hinglish: {
    appName: "Kaif's Fun Learning Lab",
    subTitle: "Makedar Alphabets, Math Games aur Rangiin Rewards!",
    alphabetsTab: "🔤 Alphabets (A-Z / a-z)",
    mathTab: "🔢 Math Lab",
    miniGamesTab: "🎮 Mini-Games",
    rewardsTab: "🏆 Rewards & Stickers",
    parentsTab: "📊 Parent Zone",
    aiBuddyBtn: "🤖 Kaif's AI",

    // Header & Stats
    stars: "Sitare",
    coins: "Sikke",
    streak: "Din Streak",
    langSelect: "Bhasha",

    // Alphabets
    upperAndLower: "Badi aur Chhoti ABCD (A-Z aur a-z)",
    vowels: "Vowels (Swar)",
    consonants: "Consonants (Vyanjan)",
    allLetters: "Sabhi Akshar",
    listenLetter: "🔊 Awaaz Suno",
    phonicsSound: "Phonics Sound",
    funFact: "Kya Aap Jante Hain?",
    traceLetter: "✍️ Akshar Likhna Sikho",
    mastered: "Sikh Liya!",
    markAsMastered: "Learned Mark Karo ⭐",

    // Math
    mathTitle: "Khel Khel Mein Ganit (Maths)",
    mathCategoryCounting: "🍎 Ginti Garden (Counting)",
    mathCategoryAddition: "➕ Jodna (Addition)",
    mathCategorySubtraction: "➖ Ghatana (Subtraction)",
    mathCategoryShapes: "📐 Aakar (Shapes)",
    mathCategorySequences: "🔢 Sahi Kram (Order)",
    startQuiz: "🚀 Math Quiz Shuru Karo",
    correct: "Sahi Jawab! 🎉",
    wrong: "Phir se try karo 🌟",
    nextQuestion: "Agla Sawal ➡️",

    // Mini-Games
    game1Title: "🔤 Phonics Picture Match",
    game1Desc: "Photo ke sath sahi letter milao!",
    game2Title: "🎈 Math Balloon Pop",
    game2Desc: "Sahi number wale balloon phodo!",
    game3Title: "🃏 Memory Cards",
    game3Desc: "Same letters aur numbers ke jode dhoondo!",
    game4Title: "✏️ Word Builder",
    game4Desc: "Letters jod kar pyare shabd banao!",

    // Rewards
    stickerAlbum: "🎨 Interactive Sticker Board",
    unlockStickers: "🛒 Sticker Shop",
    placeStickers: "Board par stickers lagao aur sajao!",
    clearBoard: "Board Saaf Karo",
    changeTheme: "Theme Badlo",
    buySticker: "Unlock karo",

    // Parents
    parentLockTitle: "🔒 Parent Verification",
    parentLockDesc: "Parent Zone me jaane ke liye yeh sawal solve karein:",
    enterPin: "Ya PIN darj karein:",
    verifyBtn: "Parent Zone Kholein",
    parentDashboardTitle: "📊 Parent Progress Dashboard",
    childProgressOverview: "Bacche Ki Padhai Ki Progress",
    totalLearnedTime: "Kul Practise Kiya Samay (Minutes)",
    alphabetMastery: "Alphabets (A-Z) Ki Tayyari",
    mathMastery: "Maths Mein Pakad",
    quizHistory: "Recent Quizzes History",
    resetProgress: "Progress Reset Karein",

    // AI Buddy
    aiModalTitle: "🤖 Kaif's AI (Personal Assistant)",
    aiModalDesc: "Kaif sir dwara banaya gaya AI • Poocho 'Who created you?' ya website ki baare me!",
    aiAskPlaceholder: "Kaif's AI se poocho (e.g., Who created you? Is website ke baare me batao...)",
    send: "Poocho"
  },
  hi: {
    appName: "Kaif's Fun Learning Lab",
    subTitle: "मज़ेदार वर्णमाला, गणित के खेल और रंगीन पुरस्कार!",
    alphabetsTab: "🔤 वर्णमाला (A-Z)",
    mathTab: "🔢 गणित लैब",
    miniGamesTab: "🎮 मिनी-गेम्स",
    rewardsTab: "🏆 पुरस्कार व स्टिकर",
    parentsTab: "📊 अभिभावक क्षेत्र",
    aiBuddyBtn: "🤖 कैफ़ का AI (Kaif's AI)",

    // Header & Stats
    stars: "सितारे",
    coins: "सिक्के",
    streak: "दिन स्ट्रिक",
    langSelect: "भाषा",

    // Alphabets
    upperAndLower: "बड़ी और छोटी वर्णमाला (A-Z / a-z)",
    vowels: "स्वर (Vowels)",
    consonants: "व्यंजन (Consonants)",
    allLetters: "सभी अक्षर",
    listenLetter: "🔊 आवाज सुनें",
    phonicsSound: "ध्वनि उच्चारण",
    funFact: "क्या आप जानते हैं?",
    traceLetter: "✍️ अक्षर लिखना सीखें",
    mastered: "सीख लिया!",
    markAsMastered: "सीखा हुआ चिह्नित करें ⭐",

    // Math
    mathTitle: "खेल-खेल में गणित सीखें",
    mathCategoryCounting: "🍎 गिनती उद्यान",
    mathCategoryAddition: "➕ जोड़ना सीखें",
    mathCategorySubtraction: "➖ घटाना सीखें",
    mathCategoryShapes: "📐 आकार पहचानें",
    mathCategorySequences: "🔢 सही क्रम",
    startQuiz: "🚀 गणित प्रश्नोत्तरी शुरू करें",
    correct: "सही उत्तर! 🎉",
    wrong: "फिर से प्रयास करें 🌟",
    nextQuestion: "अगला प्रश्न ➡️",

    // Mini-Games
    game1Title: "🔤 चित्र एवं अक्षर मिलान",
    game1Desc: "चित्र के अनुसार सही अक्षर चुनें!",
    game2Title: "🎈 गणित गुब्बारा फोड़",
    game2Desc: "सही संख्या वाले गुब्बारे फोड़ें!",
    game3Title: "🃏 स्मृति कार्ड खेल",
    game3Desc: "समान अक्षरों और संख्याओं के जोड़े खोजें!",
    game4Title: "✏️ शब्द निर्माता",
    game4Desc: "अक्षरों को जोड़कर शब्द बनाएं!",

    // Rewards
    stickerAlbum: "🎨 स्टिकर बोर्ड",
    unlockStickers: "🛒 स्टिकर दुकान",
    placeStickers: "बोर्ड पर स्टिकर लगाएं और सजाएं!",
    clearBoard: "बोर्ड साफ करें",
    changeTheme: "विषय बदलें",
    buySticker: "अनलॉक करें",

    // Parents
    parentLockTitle: "🔒 अभिभावक सत्यापन",
    parentLockDesc: "अभिभावक क्षेत्र में जाने के लिए इसे हल करें:",
    enterPin: "या पिन दर्ज करें:",
    verifyBtn: "सत्यापित करें",
    parentDashboardTitle: "📊 अभिभावक प्रगति रिपोर्ट",
    childProgressOverview: "बच्चे की सीखने की प्रगति",
    totalLearnedTime: "कुल अभ्यास समय (मिनट)",
    alphabetMastery: "वर्णमाला की तैयारी",
    mathMastery: "गणित कौशल क्षमता",
    quizHistory: "हाल के प्रश्नोत्तरी रिकॉर्ड",
    resetProgress: "प्रगति रीसेट करें",

    // AI Buddy
    aiModalTitle: "🤖 कैफ़ का AI (Kaif's AI)",
    aiModalDesc: "कैफ़ सर (Kaif sir) द्वारा निर्मित • मुझसे पूछें 'Who created you?' या वेबसाइट के बारे में!",
    aiAskPlaceholder: "कैफ़ के AI से पूछें (उदा. मुझे किसने बनाया? इस वेबसाइट की जानकारी दें...)",
    send: "पूछें"
  }
};
