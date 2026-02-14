import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Clock, Target, Award } from 'lucide-react';
import { getQuizHistory } from '../services/storageService';
import { QuizSession } from '../types';

export const Statistics: React.FC = () => {
    const [quizHistory, setQuizHistory] = useState<QuizSession[]>([]);

    useEffect(() => {
        const history = getQuizHistory();
        setQuizHistory(history);
    }, []);

    // Calculate statistics
    const totalQuizzes = quizHistory.length;
    const totalTime = quizHistory.reduce((sum, q) => sum + q.timeSpent, 0);
    const averageTime = totalQuizzes > 0 ? Math.round(totalTime / totalQuizzes) : 0;
    const averageScore = totalQuizzes > 0
        ? Math.round(quizHistory.reduce((sum, q) => sum + q.score, 0) / totalQuizzes)
        : 0;
    const totalCorrect = quizHistory.reduce((sum, q) => sum + q.correctAnswers, 0);
    const totalQuestions = quizHistory.reduce((sum, q) => sum + q.totalQuestions, 0);
    const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    // Chart data - Last 7 quizzes
    const recentQuizzes = quizHistory.slice(-7).map((q, i) => ({
        name: `Quiz ${i + 1}`,
        score: q.score,
        time: Math.round(q.timeSpent / 60), // Convert to minutes
    }));

    // Subject distribution
    const subjectStats = quizHistory.reduce((acc, q) => {
        acc[q.subjectId] = (acc[q.subjectId] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const subjectData = Object.entries(subjectStats).map(([subject, count]) => ({
        name: subject.replace('math-', ''),
        value: count,
    }));

    const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444'];

    return (
        <div className="space-y-8 animate-fade-in pb-10">
            <header>
                <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-3">
                    <TrendingUp className="text-blue-500" size={32} />
                    Thống kê
                </h1>
                <p className="text-slate-500 dark:text-slate-400">
                    Phân tích chi tiết về tiến độ học tập của bạn
                </p>
            </header>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white shadow-lg">
                    <div className="flex items-center gap-3 mb-2">
                        <Target size={24} />
                        <h3 className="font-bold">Tổng Quiz</h3>
                    </div>
                    <p className="text-3xl font-bold">{totalQuizzes}</p>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl text-white shadow-lg">
                    <div className="flex items-center gap-3 mb-2">
                        <Award size={24} />
                        <h3 className="font-bold">Độ chính xác</h3>
                    </div>
                    <p className="text-3xl font-bold">{accuracy}%</p>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl text-white shadow-lg">
                    <div className="flex items-center gap-3 mb-2">
                        <TrendingUp size={24} />
                        <h3 className="font-bold">Điểm TB</h3>
                    </div>
                    <p className="text-3xl font-bold">{averageScore}</p>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-2xl text-white shadow-lg">
                    <div className="flex items-center gap-3 mb-2">
                        <Clock size={24} />
                        <h3 className="font-bold">Thời gian TB</h3>
                    </div>
                    <p className="text-3xl font-bold">{Math.floor(averageTime / 60)}:{(averageTime % 60).toString().padStart(2, '0')}</p>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Score Trend */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-4">Xu hướng điểm số</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={recentQuizzes}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} domain={[0, 100]} />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                }}
                            />
                            <Line type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={3} dot={{ fill: '#3B82F6', r: 5 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Subject Distribution */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-4">Phân bố môn học</h3>
                    {subjectData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={subjectData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {subjectData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-[250px] flex items-center justify-center text-slate-400">
                            Chưa có dữ liệu
                        </div>
                    )}
                </div>

                {/* Time Spent */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-4">Thời gian làm bài</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={recentQuizzes}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                }}
                            />
                            <Bar dataKey="time" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Recent Activity */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                    <h3 className="font-bold text-slate-800 dark:text-white mb-4">Hoạt động gần đây</h3>
                    <div className="space-y-3 max-h-[250px] overflow-y-auto">
                        {quizHistory.slice(-5).reverse().map((quiz, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900 rounded-lg">
                                <div>
                                    <p className="font-medium text-slate-800 dark:text-white text-sm">
                                        {quiz.subjectId.replace('math-', '').charAt(0).toUpperCase() + quiz.subjectId.replace('math-', '').slice(1)}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {new Date(quiz.date).toLocaleDateString('vi-VN')}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className={`font-bold ${quiz.score >= 80 ? 'text-green-600' : quiz.score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                                        {quiz.score}
                                    </p>
                                    <p className="text-xs text-slate-500">{quiz.correctAnswers}/{quiz.totalQuestions}</p>
                                </div>
                            </div>
                        ))}
                        {quizHistory.length === 0 && (
                            <div className="text-center py-8 text-slate-400">
                                Chưa có hoạt động nào
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
