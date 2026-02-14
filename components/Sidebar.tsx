import React from 'react';
import { LayoutDashboard, BookOpen, BrainCircuit, ScanLine, Settings, GraduationCap, X, Trophy, BookMarked, TrendingUp, Target, Zap } from 'lucide-react';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    isOpen: boolean;
    onClose: () => void;
}

const NAV_ITEMS = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'quiz', label: 'Luyện tập', icon: Target },
    { id: 'flashcards', label: 'Flashcards', icon: Zap },
    { id: 'tutor', label: 'AI Gia sư', icon: BrainCircuit },
    { id: 'converter', label: 'Scan & Giải Toán', icon: ScanLine },
    { id: 'formulas', label: 'Công thức', icon: BookMarked },
    { id: 'achievements', label: 'Thành tựu', icon: Trophy },
    { id: 'leaderboard', label: 'Xếp hạng', icon: TrendingUp },
    { id: 'statistics', label: 'Thống kê', icon: BookOpen },
    { id: 'settings', label: 'Cài đặt', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, onClose }) => {
    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            />

            {/* Sidebar Content */}
            <aside className={`fixed top-0 left-0 z-50 h-full w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                            <GraduationCap size={24} />
                        </div>
                        <div>
                            <h1 className="font-bold text-lg text-slate-800 dark:text-white leading-tight">MathGenius</h1>
                            <span className="text-xs text-slate-500 font-medium">AI Learning</span>
                        </div>
                    </div>
                    <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-slate-600">
                        <X size={24} />
                    </button>
                </div>

                <nav className="p-4 space-y-2 mt-4">
                    {NAV_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setActiveTab(item.id);
                                    if (window.innerWidth < 1024) onClose();
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive
                                        ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 font-semibold shadow-sm'
                                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200'
                                    }`}
                            >
                                <Icon size={20} className={isActive ? 'text-blue-500' : 'text-slate-400 group-hover:text-slate-600'} />
                                <span>{item.label}</span>
                                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500" />}
                            </button>
                        );
                    })}
                </nav>

                <div className="absolute bottom-6 left-0 w-full px-6">
                    <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-2xl p-4 text-white shadow-lg shadow-violet-500/25">
                        <p className="text-sm font-medium mb-1">Phiên bản Pro</p>
                        <p className="text-xs text-white/80 mb-3">Mở khóa tính năng không giới hạn</p>
                        <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-semibold backdrop-blur-sm transition-colors">
                            Nâng cấp ngay
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};
