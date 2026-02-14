import React, { useState, useEffect } from 'react';
import { Achievement } from '../types';
import { AchievementCard } from '../components/AchievementCard';
import { Trophy, Award, Target } from 'lucide-react';
import { DEFAULT_ACHIEVEMENTS, checkAchievements } from '../utils/gamification';
import { getQuizHistory, getAchievements, saveAchievements } from '../services/storageService';
import { getUserProgress } from '../services/storageService';

export const Achievements: React.FC = () => {
    const [achievements, setAchievements] = useState<Achievement[]>([]);
    const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

    useEffect(() => {
        // Load achievements from storage or use defaults
        let savedAchievements = getAchievements();
        if (savedAchievements.length === 0) {
            savedAchievements = DEFAULT_ACHIEVEMENTS;
            saveAchievements(savedAchievements);
        }

        // Check and update achievements based on current progress
        const quizHistory = getQuizHistory();
        const userProgress = getUserProgress();
        const averageScore = userProgress?.averageScore || 0;
        const streakDays = userProgress?.streakDays || 0;

        const updatedAchievements = checkAchievements(savedAchievements, quizHistory, averageScore, streakDays);
        setAchievements(updatedAchievements);
        saveAchievements(updatedAchievements);
    }, []);

    const filteredAchievements = achievements.filter(a => {
        if (filter === 'unlocked') return a.unlocked;
        if (filter === 'locked') return !a.unlocked;
        return true;
    });

    const unlockedCount = achievements.filter(a => a.unlocked).length;
    const totalCount = achievements.length;
    const completionPercent = (unlockedCount / totalCount) * 100;

    return (
        <div className="space-y-8 animate-fade-in pb-10">
            <header>
                <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-3">
                    <Trophy className="text-yellow-500" size={32} />
                    Thành tựu
                </h1>
                <p className="text-slate-500 dark:text-slate-400">
                    Mở khóa huy hiệu bằng cách hoàn thành các thử thách học tập
                </p>
            </header>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-yellow-500 to-orange-500 p-6 rounded-2xl text-white shadow-lg">
                    <div className="flex items-center gap-3 mb-2">
                        <Award size={24} />
                        <h3 className="font-bold">Đã mở khóa</h3>
                    </div>
                    <p className="text-3xl font-bold">{unlockedCount}/{totalCount}</p>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-purple-500 p-6 rounded-2xl text-white shadow-lg">
                    <div className="flex items-center gap-3 mb-2">
                        <Target size={24} />
                        <h3 className="font-bold">Hoàn thành</h3>
                    </div>
                    <p className="text-3xl font-bold">{Math.round(completionPercent)}%</p>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-6 rounded-2xl text-white shadow-lg">
                    <div className="flex items-center gap-3 mb-2">
                        <Trophy size={24} />
                        <h3 className="font-bold">Điểm thành tựu</h3>
                    </div>
                    <p className="text-3xl font-bold">{unlockedCount * 100}</p>
                </div>
            </div>

            {/* Filter */}
            <div className="flex gap-3">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'all'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                >
                    Tất cả ({totalCount})
                </button>
                <button
                    onClick={() => setFilter('unlocked')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'unlocked'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                >
                    Đã mở ({unlockedCount})
                </button>
                <button
                    onClick={() => setFilter('locked')}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${filter === 'locked'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                >
                    Chưa mở ({totalCount - unlockedCount})
                </button>
            </div>

            {/* Achievement Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAchievements.map(achievement => (
                    <AchievementCard key={achievement.id} achievement={achievement} />
                ))}
            </div>

            {filteredAchievements.length === 0 && (
                <div className="text-center py-12 text-slate-400">
                    <Trophy size={48} className="mx-auto mb-4 opacity-20" />
                    <p>Không có thành tựu nào trong danh mục này</p>
                </div>
            )}
        </div>
    );
};
