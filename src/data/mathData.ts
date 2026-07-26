import { MathQuestion } from '../types';

export const mathQuestionsList: MathQuestion[] = [
  // COUNTING
  {
    id: 'cnt_1',
    category: 'counting',
    questionEn: 'How many apples do you see on the tree?',
    questionHinglish: 'Ped par kitne apples (seb) hain? Ginte hain!',
    questionHi: 'पेड़ पर कितने सेब हैं? गिनें!',
    visualItems: ['🍎', '🍎', '🍎'],
    options: [2, 3, 4, 5],
    correctAnswer: 3,
    explanationEn: 'Let us count together: 1, 2, 3 apples!',
    explanationHinglish: 'Ek, do, teen! Kul 3 apples hain!',
    explanationHi: 'एक, दो, तीन! कुल 3 सेब हैं!'
  },
  {
    id: 'cnt_2',
    category: 'counting',
    questionEn: 'Count the star rockets in space!',
    questionHinglish: 'Space mein kitne rockets tair rahe hain?',
    questionHi: 'अंतरिक्ष में कितने रॉकेट उड़ रहे हैं?',
    visualItems: ['🚀', '🚀', '🚀', '🚀', '🚀'],
    options: [4, 5, 6, 3],
    correctAnswer: 5,
    explanationEn: '1, 2, 3, 4, 5 rockets zooming!',
    explanationHinglish: '1, 2, 3, 4, 5 rockets ud rahe hain!',
    explanationHi: '1, 2, 3, 4, 5 रॉकेट हैं!'
  },
  {
    id: 'cnt_3',
    category: 'counting',
    questionEn: 'How many cute kittens are playing?',
    questionHinglish: 'Kitne pyare billi ke bacche khel rahe hain?',
    questionHi: 'कितने प्यारे बिल्ली के बच्चे खेल रहे हैं?',
    visualItems: ['🐱', '🐱'],
    options: [1, 2, 3, 4],
    correctAnswer: 2,
    explanationEn: 'One and Two! 2 kittens!',
    explanationHinglish: 'Ek aur Do! Total 2 billiyaan!',
    explanationHi: 'एक और दो! कुल 2 बिल्लियां!'
  },

  // ADDITION
  {
    id: 'add_1',
    category: 'addition',
    questionEn: 'Kaif has 2 balloons 🎈🎈 and gets 2 more 🎈🎈. How many in total?',
    questionHinglish: 'Kaif ke paas 2 balloons hain 🎈🎈 aur 2 aur mile 🎈🎈. Total kitne huye?',
    questionHi: 'कैफ़ के पास 2 गुब्बारे हैं 🎈🎈 और 2 और मिले 🎈🎈। कुल कितने हुए?',
    num1: 2,
    num2: 2,
    operator: '+',
    visualItems: ['🎈', '🎈', '+', '🎈', '🎈'],
    options: [3, 4, 5, 6],
    correctAnswer: 4,
    explanationEn: '2 + 2 = 4 balloons!',
    explanationHinglish: '2 plus 2 barabar 4 balloons!',
    explanationHi: '2 और 2 जोड़कर 4 होते हैं!'
  },
  {
    id: 'add_2',
    category: 'addition',
    questionEn: '3 juicy oranges 🍊🍊🍊 + 1 orange 🍊 = ?',
    questionHinglish: '3 santre 🍊🍊🍊 + 1 santra 🍊 = kitne?',
    questionHi: '3 संतरे 🍊🍊🍊 + 1 संतरा 🍊 = कितने?',
    num1: 3,
    num2: 1,
    operator: '+',
    visualItems: ['🍊', '🍊', '🍊', '+', '🍊'],
    options: [3, 4, 5, 2],
    correctAnswer: 4,
    explanationEn: '3 plus 1 equals 4!',
    explanationHinglish: '3 me 1 jodne par 4 bante hain!',
    explanationHi: '3 में 1 जोड़ने पर 4 बनते हैं!'
  },
  {
    id: 'add_3',
    category: 'addition',
    questionEn: '5 bright stars ⭐️⭐️⭐️⭐️⭐️ + 2 stars ⭐️⭐️ = ?',
    questionHinglish: '5 sitare ⭐️⭐️⭐️⭐️⭐️ + 2 sitare ⭐️⭐️ = kitne?',
    questionHi: '5 तारे ⭐️⭐️⭐️⭐️⭐️ + 2 तारे ⭐️⭐️ = कितने?',
    num1: 5,
    num2: 2,
    operator: '+',
    visualItems: ['⭐️', '⭐️', '⭐️', '⭐️', '⭐️', '+', '⭐️', '⭐️'],
    options: [6, 7, 8, 9],
    correctAnswer: 7,
    explanationEn: '5 + 2 = 7 shining stars!',
    explanationHinglish: '5 me 2 milane par 7 bante hain!',
    explanationHi: '5 और 2 कुल 7 तारे बनते हैं!'
  },

  // SUBTRACTION
  {
    id: 'sub_1',
    category: 'subtraction',
    questionEn: 'You had 4 ice creams 🍦🍦🍦🍦 and ate 1 🍦. How many are left?',
    questionHinglish: 'Aapke paas 4 ice creams thi 🍦🍦🍦🍦, 1 kha li 🍦. Kitni bachi?',
    questionHi: 'आपके पास 4 आइसक्रीम थीं 🍦🍦🍦🍦, 1 खा ली 🍦। कितनी बचीं?',
    num1: 4,
    num2: 1,
    operator: '-',
    visualItems: ['🍦', '🍦', '🍦', '🍦'],
    options: [2, 3, 4, 1],
    correctAnswer: 3,
    explanationEn: '4 minus 1 leaves 3 ice creams!',
    explanationHinglish: '4 me se 1 ghatane par 3 bachte hain!',
    explanationHi: '4 में से 1 घटाने पर 3 बचते हैं!'
  },
  {
    id: 'sub_2',
    category: 'subtraction',
    questionEn: '5 cars 🚗🚗🚗🚗🚗. 2 cars drive away. How many remain?',
    questionHinglish: '5 gaadiyan 🚗🚗🚗🚗🚗 thi, 2 chali gayi. Kitni bachi?',
    questionHi: '5 गाड़ियां 🚗🚗🚗🚗🚗 थीं, 2 चली गईं। कितनी बचीं?',
    num1: 5,
    num2: 2,
    operator: '-',
    options: [2, 3, 4, 1],
    correctAnswer: 3,
    explanationEn: '5 - 2 = 3 cars remaining!',
    explanationHinglish: '5 me se 2 gaye toh 3 bache!',
    explanationHi: '5 में से 2 गए तो 3 बचे!'
  },

  // SHAPES
  {
    id: 'shp_1',
    category: 'shapes',
    questionEn: 'Which shape looks like a birthday wheel or full moon? 🟡',
    questionHinglish: 'Kaunsa shape gol chakki ya pure chand jaisa hota hai? 🟡',
    questionHi: 'कौन सा आकार गोल चक्कर या पूरे चांद जैसा होता है? 🟡',
    options: ['Circle (Gol)', 'Square (Chaukona)', 'Triangle (Trikona)', 'Star'],
    correctAnswer: 'Circle (Gol)',
    explanationEn: 'A Circle is round with no sharp corners!',
    explanationHinglish: 'Circle poora gol hota hai!',
    explanationHi: 'सर्कल (वृत्त) पूरी तरह गोल होता है!'
  },
  {
    id: 'shp_2',
    category: 'shapes',
    questionEn: 'How many sides does a Triangle 🔺 have?',
    questionHinglish: 'Triangle (Trikona) 🔺 ke kitne kon/sides hote hain?',
    questionHi: 'त्रिभुज (Triangle) 🔺 के कितने कोने होते हैं?',
    options: [2, 3, 4, 5],
    correctAnswer: 3,
    explanationEn: 'A Triangle has 3 sides and 3 sharp corners!',
    explanationHinglish: 'Triangle ke 3 sides hote hain!',
    explanationHi: 'त्रिभुज के 3 किनारे होते हैं!'
  },

  // SEQUENCES
  {
    id: 'seq_1',
    category: 'sequences',
    questionEn: 'Find the missing number: 1, 2, 3, ❓, 5',
    questionHinglish: 'Missing number batao: 1, 2, 3, ❓, 5',
    questionHi: 'छुपी हुई संख्या बताएं: 1, 2, 3, ❓, 5',
    options: [3, 4, 6, 7],
    correctAnswer: 4,
    explanationEn: 'After 3 comes 4! 1, 2, 3, 4, 5',
    explanationHinglish: '3 ke baad 4 aata hai! 1, 2, 3, 4, 5',
    explanationHi: '3 के बाद 4 आता है! 1, 2, 3, 4, 5'
  },
  {
    id: 'seq_2',
    category: 'sequences',
    questionEn: 'What comes next in order? 6, 7, 8, ❓',
    questionHinglish: '8 ke baad kya aata hai? 6, 7, 8, ❓',
    questionHi: '8 के बाद क्या आता है? 6, 7, 8, ❓',
    options: [7, 8, 9, 10],
    correctAnswer: 9,
    explanationEn: 'The number after 8 is 9!',
    explanationHinglish: '8 ke baad 9 aata hai!',
    explanationHi: '8 के बाद 9 आता है!'
  }
];
