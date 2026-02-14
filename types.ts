export interface Subject {
  id: string;
  name: string;
  icon: string;
  description: string;
  questionsCount: number;
  color: string;
}

export interface Question {
  id: string;
  subjectId: string;
  content: string; // Markdown supported
  type: 'multiple-choice' | 'essay';
  options?: string[];
  correctAnswer?: string; // index or text
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizSession {
  id: string;
  subjectId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number; // seconds
  date: string;
}

export interface UserProgress {
  totalAttempts: number;
  averageScore: number;
  streakDays: number;
  lastStudyDate: string;
}

export interface AppSettings {
  apiKey: string;
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  selectedModel: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
  isError?: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
  progress?: number; // 0-100
  requirement: {
    type: 'streak' | 'score' | 'quiz_count' | 'subject_master' | 'perfect_score';
    value: number;
    subjectId?: string;
  };
}

export interface UserLevel {
  currentLevel: number;
  currentXP: number;
  xpToNextLevel: number;
  title: string; // "Học sinh", "Cao thủ", "Bậc thầy"
}

export interface Flashcard {
  id: string;
  front: string; // Question or term
  back: string; // Answer or definition
  subjectId: string;
  difficulty: 'easy' | 'medium' | 'hard';
  lastReviewed?: string;
  nextReview?: string;
  reviewCount: number;
  correctCount: number;
}

export interface StudyPlan {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  startDate: string;
  endDate: string;
  dailyGoal: number; // minutes
  completed: boolean;
  progress: number; // 0-100
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  score: number;
  streak: number;
  level: number;
  rank: number;
}