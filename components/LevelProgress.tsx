import React from 'react';
import { UserLevel } from '../types';
import { Trophy } from 'lucide-react';

interface LevelProgressProps {
    level: UserLevel;
    showDetails?: boolean;
}

export const LevelProgress: React.FC<LevelProgressProps> = ({ level, showDetails = true }) => {
    const progressPercent = (level.currentXP / level.xpToNextLevel) * 100;

    return (
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <Trophy size={28} className="text-yellow-300" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold">Level {level.currentLevel}</h3>
                        <p className="text-purple-100 text-sm">{level.title}</p>
                    </div>
                </div>
                {showDetails && (
                    <div className="text-right">
                        <p className="text-sm text-purple-100">XP</p>
                        <p className="text-lg font-bold">{level.currentXP}/{level.xpToNextLevel}</p>
                    </div>
                )}
            </div>

            <div className="relative">
                <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
                {showDetails && (
                    <p className="text-xs text-purple-100 mt-2 text-center">
                        {Math.round(progressPercent)}% đến level tiếp theo
                    </p>
                )}
            </div>
        </div>
    );
};
