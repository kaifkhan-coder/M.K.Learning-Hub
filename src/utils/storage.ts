import { UserProgress, ParentSettings, StudentProfile, PermissionRequest } from '../types';

const PROGRESS_KEY = 'kaifs_lab_user_progress_v1';
const SETTINGS_KEY = 'kaifs_lab_parent_settings_v1';
const STUDENTS_KEY = 'kaifs_lab_students_v1';
const ACTIVE_STUDENT_ID_KEY = 'kaifs_lab_active_student_id_v1';
const PERMISSION_REQUESTS_KEY = 'kaifs_lab_permission_requests_v1';
const GLOBAL_LOCK_KEY = 'kaifs_lab_global_lock_v1';

export const defaultProgress: UserProgress = {
  stars: 12,
  coins: 50,
  streakDays: 3,
  lastActiveDate: new Date().toISOString().split('T')[0],
  totalMinutesLearned: 25,
  lettersMastered: ['A', 'B', 'C', 'D', 'E', 'a', 'b', 'c'],
  mathSkillsMastered: {
    counting: 80,
    addition: 60,
    subtraction: 40,
    shapes: 90,
    sequences: 50
  },
  quizHistory: [
    { date: '2026-07-22', topic: 'Alphabet A-Z', score: 5, total: 5 },
    { date: '2026-07-23', topic: 'Counting Fruits', score: 4, total: 5 },
    { date: '2026-07-24', topic: 'Addition Fun', score: 5, total: 5 }
  ],
  unlockedStickerIds: ['stk_dino', 'stk_star', 'stk_bear', 'stk_rocket'],
  placedStickers: [
    { id: 'p1', stickerId: 'stk_dino', x: 20, y: 30 },
    { id: 'p2', stickerId: 'stk_star', x: 70, y: 20 }
  ],
  stickerBoardTheme: 'space'
};

export const defaultParentSettings: ParentSettings = {
  childName: "Aarav Kumar",
  language: 'hinglish',
  parentPin: '1234',
  soundEnabled: true,
  speechRate: 0.9,
  dailyGoalMinutes: 15
};

export const defaultStudentsList: StudentProfile[] = [
  {
    id: 'std_1',
    name: 'Aarav Kumar',
    age: 6,
    grade: 'Class 1-A',
    avatarEmoji: '👦',
    parentPhone: '+91 9876543210',
    joinedDate: '2026-07-10',
    approvalStatus: 'approved',
    teacherNotes: 'Excellent performance in visual counting and letters A-E. Working on subtraction.',
    progress: { ...defaultProgress }
  },
  {
    id: 'std_2',
    name: 'Ananya Sharma',
    age: 5,
    grade: 'Kindergarten / LKG',
    avatarEmoji: '👧',
    parentPhone: '+91 9123456789',
    joinedDate: '2026-07-12',
    approvalStatus: 'approved',
    teacherNotes: 'Enthusiastic letter tracer! Loves the Phonics Matching mini-game.',
    progress: {
      stars: 28,
      coins: 90,
      streakDays: 5,
      lastActiveDate: new Date().toISOString().split('T')[0],
      totalMinutesLearned: 42,
      lettersMastered: ['A', 'B', 'C', 'D', 'F', 'G', 'H', 'a', 'b', 'c', 'd'],
      mathSkillsMastered: {
        counting: 95,
        addition: 75,
        subtraction: 50,
        shapes: 100,
        sequences: 70
      },
      quizHistory: [
        { date: '2026-07-23', topic: 'Shapes Explorer', score: 5, total: 5 },
        { date: '2026-07-24', topic: 'Phonics Match', score: 5, total: 5 }
      ],
      unlockedStickerIds: ['stk_dino', 'stk_star', 'stk_unicorn', 'stk_crown'],
      placedStickers: [{ id: 'p1', stickerId: 'stk_unicorn', x: 50, y: 50 }],
      stickerBoardTheme: 'magic'
    }
  },
  {
    id: 'std_3',
    name: 'Kabir Khan',
    age: 7,
    grade: 'Class 2-B',
    avatarEmoji: '🚀',
    parentPhone: '+91 9988776655',
    joinedDate: '2026-07-15',
    approvalStatus: 'approved',
    teacherNotes: 'Fast addition solver! Working on uppercase and lowercase letter pairs.',
    progress: {
      stars: 45,
      coins: 140,
      streakDays: 7,
      lastActiveDate: new Date().toISOString().split('T')[0],
      totalMinutesLearned: 68,
      lettersMastered: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'a', 'b', 'c', 'd', 'e'],
      mathSkillsMastered: {
        counting: 100,
        addition: 90,
        subtraction: 80,
        shapes: 85,
        sequences: 80
      },
      quizHistory: [
        { date: '2026-07-24', topic: 'Addition Fun', score: 5, total: 5 },
        { date: '2026-07-24', topic: 'Subtraction Park', score: 4, total: 5 }
      ],
      unlockedStickerIds: ['stk_rocket', 'stk_planet', 'stk_alien', 'stk_star'],
      placedStickers: [{ id: 'p1', stickerId: 'stk_rocket', x: 30, y: 40 }],
      stickerBoardTheme: 'space'
    }
  },
  {
    id: 'std_4',
    name: 'Sanya Verma',
    age: 6,
    grade: 'Class 1-A',
    avatarEmoji: '🦄',
    parentPhone: '+91 9811223344',
    joinedDate: '2026-07-18',
    approvalStatus: 'approved',
    teacherNotes: 'Great artist on the letter tracing canvas! Very consistent daily learner.',
    progress: {
      stars: 19,
      coins: 60,
      streakDays: 4,
      lastActiveDate: new Date().toISOString().split('T')[0],
      totalMinutesLearned: 30,
      lettersMastered: ['A', 'B', 'C', 'D', 'E', 'F', 'a', 'b'],
      mathSkillsMastered: {
        counting: 85,
        addition: 65,
        subtraction: 45,
        shapes: 90,
        sequences: 60
      },
      quizHistory: [
        { date: '2026-07-24', topic: 'Alphabet A-Z', score: 4, total: 5 }
      ],
      unlockedStickerIds: ['stk_star', 'stk_unicorn'],
      placedStickers: [],
      stickerBoardTheme: 'jungle'
    }
  }
];

export const loadStudentsList = (): StudentProfile[] => {
  try {
    const saved = localStorage.getItem(STUDENTS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to load students list from localStorage:', e);
  }
  saveStudentsList(defaultStudentsList);
  return defaultStudentsList;
};

export const saveStudentsList = (students: StudentProfile[]): void => {
  try {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  } catch (e) {
    console.warn('Failed to save students list to localStorage:', e);
  }
};

export const loadActiveStudentId = (): string => {
  try {
    const saved = localStorage.getItem(ACTIVE_STUDENT_ID_KEY);
    if (saved) return saved;
  } catch (e) {
    console.warn('Failed to load active student ID:', e);
  }
  return 'std_1';
};

export const saveActiveStudentId = (id: string): void => {
  try {
    localStorage.setItem(ACTIVE_STUDENT_ID_KEY, id);
  } catch (e) {
    console.warn('Failed to save active student ID:', e);
  }
};

export const loadPermissionRequests = (): PermissionRequest[] => {
  try {
    const saved = localStorage.getItem(PERMISSION_REQUESTS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn('Failed to load permission requests:', e);
  }
  return [];
};

export const savePermissionRequests = (requests: PermissionRequest[]): void => {
  try {
    localStorage.setItem(PERMISSION_REQUESTS_KEY, JSON.stringify(requests));
  } catch (e) {
    console.warn('Failed to save permission requests:', e);
  }
};

export const loadGlobalLockState = (): boolean => {
  try {
    const saved = localStorage.getItem(GLOBAL_LOCK_KEY);
    if (saved !== null) return JSON.parse(saved);
  } catch (e) {
    console.warn('Failed to load global lock state:', e);
  }
  return false;
};

export const saveGlobalLockState = (locked: boolean): void => {
  try {
    localStorage.setItem(GLOBAL_LOCK_KEY, JSON.stringify(locked));
  } catch (e) {
    console.warn('Failed to save global lock state:', e);
  }
};

export const loadUserProgress = (): UserProgress => {
  try {
    const saved = localStorage.getItem(PROGRESS_KEY);
    if (saved) {
      return { ...defaultProgress, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.warn('Failed to load progress from localStorage:', e);
  }
  return defaultProgress;
};

export const saveUserProgress = (progress: UserProgress): void => {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (e) {
    console.warn('Failed to save progress to localStorage:', e);
  }
};

export const loadParentSettings = (): ParentSettings => {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    if (saved) {
      return { ...defaultParentSettings, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.warn('Failed to load settings from localStorage:', e);
  }
  return defaultParentSettings;
};

export const saveParentSettings = (settings: ParentSettings): void => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.warn('Failed to save settings to localStorage:', e);
  }
};

