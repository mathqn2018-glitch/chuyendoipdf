import React from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react';

// Mock leaderboard data
const MOCK_LEADERBOARD: LeaderboardEntry[] = [
    { id: '1', name: 'Nguyễn Văn A', avatar: '👨‍🎓', score: 9850, streak: 45, level: 18, rank: 1 },
    { id: '2', name: 'Trần Thị B', avatar: '👩‍🎓', score: 9200, streak: 38, level: 17, rank: 2 },
    { id: '3', name: 'Lê Văn C', avatar: '👨‍💼', score: 8750, streak: 32, level: 16, rank: 3 },
    { id: '4', name: 'Phạm Thị D', avatar: '👩‍💻', score: 8100, streak: 28, level: 15, rank: 4 },
    { id: '5', name: 'Hoàng Văn E', avatar: '👨‍🔬', score: 7650, streak: 25, level: 14, rank: 5 },
    { id: '6', name: 'Vũ Thị F', avatar: '👩‍🏫', score: 7200, streak: 22, level: 13, rank: 6 },
    { id: '7', name: 'Đặng Văn G', avatar: '👨‍🎨', score: 6800, streak: 19, level: 12, rank: 7 },
    { id: '8', name: 'Bùi Thị H', avatar: '👩‍⚕️', score: 6400, streak: 16, level: 11, rank: 8 },
    { id: '9', name: 'Học viên (Bạn)', avatar: '🎯', score: 6100, streak: 5, level: 10, rank: 9 },
    { id: '10', name: 'Đinh Văn I', avatar: '👨‍🚀', score: 5900, streak: 14, level: 10, rank: 10 },
];

export const Leaderboard: React.FC = () => {
    const userEntry = MOCK_LEADERBOARD.find(e => e.id === '9');

    const getRankIcon = (rank: number) => {
        if (rank === 1) return <Trophy className="text-yellow-500" size={24} />;
        if (rank === 2) return <Medal className="text-slate-400" size={24} />;
        if (rank === 3) return <Medal className="text-orange-600" size={24} />;
        return <span className="text-slate-400 font-bold">#{rank}</span>;
    };

    const getRankBg = (rank: number) => {
        if (rank === 1) return 'bg-gradient-to-r from-yellow-400 to-orange-500';
        if (rank === 2) return 'bg-gradient-to-r from-slate-300 to-slate-400';
        if (rank === 3) return 'bg-gradient-to-r from-orange-400 to-orange-600';
        return 'bg-slate-100 dark:bg-slate-800';
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-10">
            <header>
                <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-3">
                    <TrendingUp className="text-green-500" size={32} />
                    Bảng xếp hạng
                </h1>
                <p className="text-slate-500 dark:text-slate-400">
                    Top học viên xuất sắc nhất tuần này
                </p>
            </header>

            {/* User's Position */}
            {userEntry && (
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="text-4xl">{userEntry.avatar}</div>
                            <div>
                                <p className="text-sm text-blue-100">Vị trí của bạn</p>
                                <h3 className="text-2xl font-bold">#{userEntry.rank}</h3>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-blue-100">Điểm số</p>
                            <p className="text-2xl font-bold">{userEntry.score.toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Top 3 Podium */}
            <div className="grid grid-cols-3 gap-4 items-end">
                {/* 2nd Place */}
                <div className="text-center">
                    <div className="bg-gradient-to-br from-slate-300 to-slate-400 rounded-2xl p-6 mb-3 shadow-lg">
                        <div className="text-5xl mb-3">{MOCK_LEADERBOARD[1].avatar}</div>
                        <Medal className="text-white mx-auto mb-2" size={32} />
                        <h3 className="font-bold text-white text-lg">{MOCK_LEADERBOARD[1].name}</h3>
                        <p className="text-slate-100 text-sm">{MOCK_LEADERBOARD[1].score.toLocaleString()} điểm</p>
                    </div>
                    <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-t-xl flex items-center justify-center">
                        <span className="text-3xl font-bold text-slate-400">#2</span>
                    </div>
                </div>

                {/* 1st Place */}
                <div className="text-center">
                    <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 mb-3 shadow-2xl shadow-yellow-500/30 transform scale-110">
                        <div className="text-6xl mb-3">{MOCK_LEADERBOARD[0].avatar}</div>
                        <Trophy className="text-white mx-auto mb-2" size={36} />
                        <h3 className="font-bold text-white text-xl">{MOCK_LEADERBOARD[0].name}</h3>
                        <p className="text-yellow-100 text-sm">{MOCK_LEADERBOARD[0].score.toLocaleString()} điểm</p>
                    </div>
                    <div className="h-32 bg-yellow-200 dark:bg-yellow-700 rounded-t-xl flex items-center justify-center">
                        <span className="text-4xl font-bold text-yellow-600">#1</span>
                    </div>
                </div>

                {/* 3rd Place */}
                <div className="text-center">
                    <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl p-6 mb-3 shadow-lg">
                        <div className="text-5xl mb-3">{MOCK_LEADERBOARD[2].avatar}</div>
                        <Medal className="text-white mx-auto mb-2" size={32} />
                        <h3 className="font-bold text-white text-lg">{MOCK_LEADERBOARD[2].name}</h3>
                        <p className="text-orange-100 text-sm">{MOCK_LEADERBOARD[2].score.toLocaleString()} điểm</p>
                    </div>
                    <div className="h-20 bg-orange-200 dark:bg-orange-700 rounded-t-xl flex items-center justify-center">
                        <span className="text-3xl font-bold text-orange-600">#3</span>
                    </div>
                </div>
            </div>

            {/* Full Leaderboard */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-4 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
                    <h3 className="font-bold text-slate-800 dark:text-white">Toàn bộ bảng xếp hạng</h3>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-700">
                    {MOCK_LEADERBOARD.map((entry) => (
                        <div
                            key={entry.id}
                            className={`p-4 flex items-center gap-4 transition-colors ${entry.id === '9'
                                    ? 'bg-blue-50 dark:bg-blue-900/20'
                                    : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'
                                }`}
                        >
                            <div className="w-12 flex items-center justify-center">
                                {getRankIcon(entry.rank)}
                            </div>
                            <div className="text-3xl">{entry.avatar}</div>
                            <div className="flex-1">
                                <h4 className="font-bold text-slate-800 dark:text-white">{entry.name}</h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Level {entry.level} • {entry.streak} ngày streak
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-lg text-slate-800 dark:text-white">
                                    {entry.score.toLocaleString()}
                                </p>
                                <p className="text-xs text-slate-500">điểm</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
