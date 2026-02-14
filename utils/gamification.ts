// Gamification utilities
import { Achievement, UserLevel, QuizSession } from '../types';

// XP calculation
export const calculateXP = (score: number, difficulty: string, timeSpent: number): number => {
    let baseXP = score * 10;

    // Difficulty multiplier
    const difficultyMultiplier = {
        easy: 1,
        medium: 1.5,
        hard: 2,
    }[difficulty] || 1;

    // Time bonus (faster = more XP, but capped)
    const timeBonus = Math.max(0, 100 - timeSpent / 60) * 0.5;

    return Math.round(baseXP * difficultyMultiplier + timeBonus);
};

// Level calculation
export const calculateLevel = (totalXP: number): UserLevel => {
    // Level formula: level = floor(sqrt(XP / 100))
    const level = Math.floor(Math.sqrt(totalXP / 100)) + 1;
    const xpForCurrentLevel = (level - 1) ** 2 * 100;
    const xpForNextLevel = level ** 2 * 100;
    const currentXP = totalXP - xpForCurrentLevel;
    const xpToNextLevel = xpForNextLevel - xpForCurrentLevel;

    // Title based on level
    let title = 'Học sinh';
    if (level >= 20) title = 'Bậc thầy';
    else if (level >= 15) title = 'Chuyên gia';
    else if (level >= 10) title = 'Cao thủ';
    else if (level >= 5) title = 'Học viên';

    return {
        currentLevel: level,
        currentXP,
        xpToNextLevel,
        title,
    };
};

// Default achievements
export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
    {
        id: 'first_quiz',
        name: 'Bước đầu tiên',
        description: 'Hoàn thành quiz đầu tiên',
        icon: '🎯',
        unlocked: false,
        requirement: { type: 'quiz_count', value: 1 },
    },
    {
        id: 'quiz_master',
        name: 'Bậc thầy Quiz',
        description: 'Hoàn thành 50 quiz',
        icon: '🏆',
        unlocked: false,
        requirement: { type: 'quiz_count', value: 50 },
    },
    {
        id: 'perfect_score',
        name: 'Hoàn hảo',
        description: 'Đạt 100 điểm trong một quiz',
        icon: '💯',
        unlocked: false,
        requirement: { type: 'perfect_score', value: 100 },
    },
    {
        id: 'streak_7',
        name: 'Tuần hoàn hảo',
        description: 'Học liên tục 7 ngày',
        icon: '🔥',
        unlocked: false,
        requirement: { type: 'streak', value: 7 },
    },
    {
        id: 'streak_30',
        name: 'Tháng kiên trì',
        description: 'Học liên tục 30 ngày',
        icon: '⚡',
        unlocked: false,
        requirement: { type: 'streak', value: 30 },
    },
    {
        id: 'high_score',
        name: 'Điểm cao',
        description: 'Đạt điểm trung bình trên 90',
        icon: '⭐',
        unlocked: false,
        requirement: { type: 'score', value: 90 },
    },
    {
        id: 'algebra_master',
        name: 'Bậc thầy Đại số',
        description: 'Hoàn thành 20 quiz Đại số',
        icon: '📐',
        unlocked: false,
        requirement: { type: 'subject_master', value: 20, subjectId: 'math-algebra' },
    },
    {
        id: 'calculus_master',
        name: 'Bậc thầy Giải tích',
        description: 'Hoàn thành 20 quiz Giải tích',
        icon: '∫',
        unlocked: false,
        requirement: { type: 'subject_master', value: 20, subjectId: 'math-calculus' },
    },
];

// Check and unlock achievements
export const checkAchievements = (
    achievements: Achievement[],
    quizHistory: QuizSession[],
    averageScore: number,
    streakDays: number
): Achievement[] => {
    return achievements.map(achievement => {
        if (achievement.unlocked) return achievement;

        let shouldUnlock = false;
        let progress = 0;

        switch (achievement.requirement.type) {
            case 'quiz_count':
                const totalQuizzes = quizHistory.length;
                progress = Math.min(100, (totalQuizzes / achievement.requirement.value) * 100);
                shouldUnlock = totalQuizzes >= achievement.requirement.value;
                break;

            case 'perfect_score':
                const hasPerfectScore = quizHistory.some(q => q.score >= achievement.requirement.value);
                progress = hasPerfectScore ? 100 : 0;
                shouldUnlock = hasPerfectScore;
                break;

            case 'streak':
                progress = Math.min(100, (streakDays / achievement.requirement.value) * 100);
                shouldUnlock = streakDays >= achievement.requirement.value;
                break;

            case 'score':
                progress = Math.min(100, (averageScore / achievement.requirement.value) * 100);
                shouldUnlock = averageScore >= achievement.requirement.value;
                break;

            case 'subject_master':
                const subjectQuizzes = quizHistory.filter(q => q.subjectId === achievement.requirement.subjectId);
                progress = Math.min(100, (subjectQuizzes.length / achievement.requirement.value) * 100);
                shouldUnlock = subjectQuizzes.length >= achievement.requirement.value;
                break;
        }

        return {
            ...achievement,
            unlocked: shouldUnlock,
            unlockedDate: shouldUnlock ? new Date().toISOString() : undefined,
            progress: Math.round(progress),
        };
    });
};

// Generate confetti effect (to be used with canvas-confetti library)
export const celebrateAchievement = () => {
    // This will be implemented when canvas-confetti is available
    console.log('🎉 Achievement unlocked!');
};
