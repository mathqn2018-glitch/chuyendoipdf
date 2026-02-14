// Storage Service - Centralized data persistence
import { QuizSession, UserProgress, Achievement, ChatMessage } from '../types';

const STORAGE_KEYS = {
    QUIZ_HISTORY: 'math_quiz_history',
    USER_PROGRESS: 'math_user_progress',
    ACHIEVEMENTS: 'math_achievements',
    CHAT_HISTORY: 'math_chat_history',
    SETTINGS: 'math_app_settings',
    FLASHCARDS: 'math_flashcards',
    STUDY_PLAN: 'math_study_plan',
} as const;

// Quiz History
export const saveQuizSession = (session: QuizSession): void => {
    try {
        const history = getQuizHistory();
        history.push(session);
        localStorage.setItem(STORAGE_KEYS.QUIZ_HISTORY, JSON.stringify(history));
    } catch (error) {
        console.error('Failed to save quiz session:', error);
    }
};

export const getQuizHistory = (): QuizSession[] => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.QUIZ_HISTORY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to get quiz history:', error);
        return [];
    }
};

export const clearQuizHistory = (): void => {
    localStorage.removeItem(STORAGE_KEYS.QUIZ_HISTORY);
};

// User Progress
export const saveUserProgress = (progress: UserProgress): void => {
    try {
        localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(progress));
    } catch (error) {
        console.error('Failed to save user progress:', error);
    }
};

export const getUserProgress = (): UserProgress | null => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Failed to get user progress:', error);
        return null;
    }
};

// Achievements
export const saveAchievements = (achievements: Achievement[]): void => {
    try {
        localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
    } catch (error) {
        console.error('Failed to save achievements:', error);
    }
};

export const getAchievements = (): Achievement[] => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to get achievements:', error);
        return [];
    }
};

// Chat History
export const saveChatHistory = (messages: ChatMessage[]): void => {
    try {
        localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(messages));
    } catch (error) {
        console.error('Failed to save chat history:', error);
    }
};

export const getChatHistory = (): ChatMessage[] => {
    try {
        const data = localStorage.getItem(STORAGE_KEYS.CHAT_HISTORY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Failed to get chat history:', error);
        return [];
    }
};

export const clearChatHistory = (): void => {
    localStorage.removeItem(STORAGE_KEYS.CHAT_HISTORY);
};

// Export all data
export const exportAllData = (): string => {
    const allData = {
        quizHistory: getQuizHistory(),
        userProgress: getUserProgress(),
        achievements: getAchievements(),
        chatHistory: getChatHistory(),
        exportDate: new Date().toISOString(),
    };
    return JSON.stringify(allData, null, 2);
};

// Import data
export const importData = (jsonData: string): boolean => {
    try {
        const data = JSON.parse(jsonData);
        if (data.quizHistory) localStorage.setItem(STORAGE_KEYS.QUIZ_HISTORY, JSON.stringify(data.quizHistory));
        if (data.userProgress) localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(data.userProgress));
        if (data.achievements) localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(data.achievements));
        if (data.chatHistory) localStorage.setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(data.chatHistory));
        return true;
    } catch (error) {
        console.error('Failed to import data:', error);
        return false;
    }
};

// Clear all data
export const clearAllData = (): void => {
    Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
    });
};
