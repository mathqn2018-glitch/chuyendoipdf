import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Converter } from './pages/Converter';
import { Tutor } from './pages/Tutor';
import { Quiz } from './pages/Quiz';
import { Achievements } from './pages/Achievements';
import { Flashcards } from './pages/Flashcards';
import { FormulaLibrary } from './pages/FormulaLibrary';
import { Leaderboard } from './pages/Leaderboard';
import { Statistics } from './pages/Statistics';
import { ApiKeyModal } from './components/ApiKeyModal';
import { LevelProgress } from './components/LevelProgress';
import { MOCK_SUBJECTS } from './constants';
import { AppSettings, UserProgress, UserLevel } from './types';
import { Menu, Moon, Sun } from 'lucide-react';
import { calculateLevel } from './utils/gamification';
import { getQuizHistory, getUserProgress, saveUserProgress } from './services/storageService';

export default function App() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);

    // Settings & State
    const [settings, setSettings] = useState<AppSettings>(() => {
        const saved = localStorage.getItem('math_app_settings');
        return saved ? JSON.parse(saved) : { apiKey: '', theme: 'light', soundEnabled: true, selectedModel: 'gemini-3-flash-preview' };
    });

    const [progress, setProgress] = useState<UserProgress>(() => {
        const saved = getUserProgress();
        return saved || {
            totalAttempts: 0,
            averageScore: 0,
            streakDays: 0,
            lastStudyDate: new Date().toISOString()
        };
    });

    const [userLevel, setUserLevel] = useState<UserLevel>(() => {
        const quizHistory = getQuizHistory();
        const totalXP = quizHistory.reduce((sum, q) => sum + q.score * 10, 0);
        return calculateLevel(totalXP);
    });

    const [isKeyModalOpen, setKeyModalOpen] = useState(false);

    // Theme Handling
    useEffect(() => {
        if (settings.theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('math_app_settings', JSON.stringify(settings));
    }, [settings]);

    // Initial Key Check
    useEffect(() => {
        if (!settings.apiKey) {
            // Delay slightly for better UX
            const timer = setTimeout(() => setKeyModalOpen(true), 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleSaveApiKey = (key: string) => {
        setSettings(prev => ({ ...prev, apiKey: key }));
        setKeyModalOpen(false);
    };

    const toggleTheme = () => {
        setSettings(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
    };

    // Render Content Logic
    const renderContent = () => {
        if (activeTab === 'quiz' && selectedSubjectId) {
            return <Quiz subjectId={selectedSubjectId} onBack={() => {
                setSelectedSubjectId(null);
                setActiveTab('dashboard');
            }} />;
        }

        switch (activeTab) {
            case 'dashboard':
                return <Dashboard
                    subjects={MOCK_SUBJECTS}
                    progress={progress}
                    onSelectSubject={(id) => {
                        setSelectedSubjectId(id);
                        setActiveTab('quiz');
                    }}
                />;
            case 'converter':
                return <Converter settings={settings} setApiKeyModalOpen={setKeyModalOpen} />;
            case 'tutor':
                return <Tutor settings={settings} setApiKeyModalOpen={setKeyModalOpen} />;
            case 'flashcards':
                return <Flashcards />;
            case 'achievements':
                return <Achievements />;
            case 'formulas':
                return <FormulaLibrary />;
            case 'leaderboard':
                return <Leaderboard />;
            case 'statistics':
                return <Statistics />;
            case 'quiz': // Fallback if no subject selected
                return <Dashboard
                    subjects={MOCK_SUBJECTS}
                    progress={progress}
                    onSelectSubject={(id) => {
                        setSelectedSubjectId(id);
                    }}
                />;
            case 'settings':
                return (
                    <div className="max-w-2xl mx-auto animate-fade-in">
                        <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Cài đặt</h1>

                        {/* Level Progress */}
                        <div className="mb-6">
                            <LevelProgress level={userLevel} />
                        </div>

                        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                                <div>
                                    <h3 className="font-semibold text-slate-800 dark:text-white">API Key</h3>
                                    <p className="text-sm text-slate-500">Quản lý khóa kết nối Gemini AI</p>
                                </div>
                                <button onClick={() => setKeyModalOpen(true)} className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors">
                                    Thay đổi
                                </button>
                            </div>
                            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                                <div>
                                    <h3 className="font-semibold text-slate-800 dark:text-white">Giao diện</h3>
                                    <p className="text-sm text-slate-500">Chuyển đổi Sáng / Tối</p>
                                </div>
                                <button onClick={toggleTheme} className="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl text-slate-600 dark:text-slate-300">
                                    {settings.theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                                </button>
                            </div>
                            <div className="p-6 bg-slate-50 dark:bg-slate-900/50">
                                <p className="text-xs text-center text-slate-400">MathGenius v2.0.0 • Built with React & Gemini</p>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Main Content */}
            <div className="lg:pl-64 min-h-screen flex flex-col">
                {/* Header */}
                <header className="sticky top-0 z-30 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 px-6 py-4 flex items-center justify-between">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="lg:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                        <Menu size={24} />
                    </button>

                    <div className="flex-1 lg:hidden text-center font-bold text-slate-800 dark:text-white">MathGenius</div>

                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-bold border border-green-200">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Gemini Active
                        </div>
                        <button
                            onClick={() => setKeyModalOpen(true)}
                            className={`w-9 h-9 flex items-center justify-center rounded-full transition-colors ${settings.apiKey ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-red-100 text-red-500 animate-pulse'}`}
                            title="API Key Settings"
                        >
                            <div className="font-bold text-xs">KEY</div>
                        </button>
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-[2px] cursor-pointer">
                            <img src="https://picsum.photos/100/100" alt="Avatar" className="rounded-full w-full h-full border-2 border-white dark:border-slate-900" />
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
                    {renderContent()}
                </main>
            </div>

            <ApiKeyModal
                isOpen={isKeyModalOpen}
                onSave={handleSaveApiKey}
                initialKey={settings.apiKey}
                onClose={settings.apiKey ? () => setKeyModalOpen(false) : undefined}
            />
        </div>
    );
}
