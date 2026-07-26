export type Language = 'en' | 'hinglish' | 'hi';

export interface AlphabetItem {
  id: string;
  letterUpper: string;
  letterLower: string;
  phonics: string;
  wordEn: string;
  wordHinglish: string;
  wordHi: string;
  emoji: string;
  category: 'vowel' | 'consonant';
  funFactEn: string;
  funFactHinglish: string;
  funFactHi: string;
}

export type MathCategory = 'counting' | 'addition' | 'subtraction' | 'shapes' | 'sequences';

export interface MathQuestion {
  id: string;
  category: MathCategory;
  questionEn: string;
  questionHinglish: string;
  questionHi: string;
  num1?: number;
  num2?: number;
  operator?: '+' | '-' | 'count' | 'shape' | 'sequence';
  visualItems?: string[]; // Emojis or icons for visual counting
  options: (number | string)[];
  correctAnswer: number | string;
  explanationEn: string;
  explanationHinglish: string;
  explanationHi: string;
}

export interface Sticker {
  id: string;
  nameEn: string;
  nameHinglish: string;
  nameHi: string;
  emoji: string;
  category: 'animals' | 'space' | 'magic' | 'superhero' | 'math';
  costStars: number;
  unlocked: boolean;
  descriptionEn: string;
  descriptionHinglish: string;
  descriptionHi: string;
}

export interface UserProgress {
  stars: number;
  coins: number;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  totalMinutesLearned: number;
  lettersMastered: string[]; // ['A', 'B', 'c'...]
  mathSkillsMastered: {
    counting: number; // percentage or count
    addition: number;
    subtraction: number;
    shapes: number;
    sequences: number;
  };
  quizHistory: {
    date: string;
    topic: string;
    score: number;
    total: number;
  }[];
  unlockedStickerIds: string[];
  placedStickers: {
    id: string;
    stickerId: string;
    x: number;
    y: number;
  }[];
  stickerBoardTheme: 'jungle' | 'space' | 'underwater' | 'magic';
}

export interface ParentSettings {
  childName: string;
  language: Language;
  parentPin: string;
  soundEnabled: boolean;
  speechRate: number; // 0.7 to 1.2
  dailyGoalMinutes: number;
}

export interface HomeworkTask {
  id: string;
  targetStudentId: string; // 'all' or specific student profile ID
  targetGrade: string; // 'All' | 'Nursery' | 'LKG' | 'UKG' | 'Class 1' | 'Class 2' | 'Class 3'
  subject: 'Hindi Swar & Vyanjan' | 'Maths & Numbers' | 'English Phonics' | 'General Science & EVS';
  title: string;
  description: string;
  curriculumBoard: 'CBSE' | 'ICSE' | 'State Board' | 'Indian National Curriculum';
  assignedDate: string;
  dueDate: string;
  completedStudentIds: string[]; // List of student IDs who submitted this homework
  questions?: {
    id: string;
    question: string;
    options: string[];
    correctAnswer: string;
  }[];
}

export interface PermissionRequest {
  id: string;
  studentName: string;
  parentPhone: string;
  grade: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface StudentProfile {
  id: string;
  name: string;
  age: number;
  grade: string; // e.g. "Class 1-A", "LKG", "Class 2-B"
  avatarEmoji: string;
  parentPhone: string; // For WhatsApp messages
  joinedDate: string;
  teacherNotes?: string;
  approvalStatus: 'approved' | 'pending' | 'blocked';
  progress: UserProgress;
}

