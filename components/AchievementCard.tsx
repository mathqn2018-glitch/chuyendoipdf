import React from 'react';
import { Achievement } from '../types';
import { Lock, Check } from 'lucide-react';

interface AchievementCardProps {
    achievement: Achievement;
    onClick?: () => void;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({ achievement, onClick }) => {
    const { name, description, icon, unlocked, progress = 0 } = achievement;

    return (
        <div
            onClick={onClick}
            className={`relative p-6 rounded-2xl border-2 transition-all cursor-pointer group ${unlocked
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-400 shadow-lg shadow-yellow-500/20'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
        >
            {/* Icon */}
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-4xl mb-4 ${unlocked
                    ? 'bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg'
                    : 'bg-slate-100 dark:bg-slate-700 grayscale opacity-50'
                }`}>
                {unlocked ? icon : <Lock size={32} className="text-slate-400" />}
            </div>

            {/* Content */}
            <h3 className={`font-bold text-lg mb-1 ${unlocked ? 'text-slate-800 dark:text-white' : 'text-slate-600 dark:text-slate-400'
                }`}>
                {name}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{description}</p>

            {/* Progress bar for locked achievements */}
            {!unlocked && progress > 0 && (
                <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                        <span>Tiến độ</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Unlocked badge */}
            {unlocked && (
                <div className="absolute top-4 right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <Check size={20} className="text-white" />
                </div>
            )}
        </div>
    );
};
