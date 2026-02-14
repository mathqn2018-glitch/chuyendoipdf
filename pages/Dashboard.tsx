import React from 'react';
import { Subject, UserProgress } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Trophy, Flame, Target, ChevronRight, Calculator, Sigma, Activity, Triangle, Boxes } from 'lucide-react';

interface DashboardProps {
  subjects: Subject[];
  progress: UserProgress;
  onSelectSubject: (id: string) => void;
}

const StatCard = ({ icon: Icon, label, value, color, bg }: any) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
            <div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">{label}</p>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${bg} ${color}`}>
                <Icon size={24} />
            </div>
        </div>
    </div>
);

// Map icon string names to actual components
const IconMap: any = {
    Calculator, Sigma, Activity, Triangle, Boxes
};

export const Dashboard: React.FC<DashboardProps> = ({ subjects, progress, onSelectSubject }) => {
  const chartData = [
    { name: 'T2', score: 65 }, { name: 'T3', score: 59 },
    { name: 'T4', score: 80 }, { name: 'T5', score: 81 },
    { name: 'T6', score: 56 }, { name: 'T7', score: 95 },
    { name: 'CN', score: 88 },
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      <header>
        <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-2">Xin chào, Học viên! 👋</h1>
        <p className="text-slate-500 dark:text-slate-400">Tiếp tục hành trình chinh phục Toán học của bạn hôm nay.</p>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
            icon={Trophy} 
            label="Điểm trung bình" 
            value={`${progress.averageScore}/100`} 
            color="text-yellow-600" 
            bg="bg-yellow-100 dark:bg-yellow-900/30" 
        />
        <StatCard 
            icon={Flame} 
            label="Chuỗi ngày học" 
            value={`${progress.streakDays} ngày`} 
            color="text-orange-600" 
            bg="bg-orange-100 dark:bg-orange-900/30" 
        />
        <StatCard 
            icon={Target} 
            label="Bài tập đã làm" 
            value={progress.totalAttempts} 
            color="text-blue-600" 
            bg="bg-blue-100 dark:bg-blue-900/30" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Subjects */}
        <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">Môn học & Chủ đề</h2>
                <button className="text-sm font-medium text-blue-600 hover:text-blue-700">Xem tất cả</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subjects.map((subject) => {
                    const IconComponent = IconMap[subject.icon] || Boxes;
                    return (
                        <button 
                            key={subject.id}
                            onClick={() => onSelectSubject(subject.id)}
                            className="flex flex-col text-left p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-blue-700 transition-all group"
                        >
                            <div className="flex items-center justify-between w-full mb-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${subject.color} shadow-lg shadow-blue-500/10`}>
                                    <IconComponent size={24} />
                                </div>
                                <div className="w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-700 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                    <ChevronRight size={18} />
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1 group-hover:text-blue-600 transition-colors">{subject.name}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{subject.description}</p>
                            <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-700/50 w-full flex items-center gap-2 text-xs font-medium text-slate-400">
                                <span>{subject.questionsCount} câu hỏi</span>
                                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                <span>Tiến độ 0%</span>
                            </div>
                        </button>
                    )
                })}
            </div>
        </div>

        {/* Sidebar: Chart */}
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Hiệu suất tuần qua</h2>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fill: '#94a3b8', fontSize: 12 }} 
                            dy={10}
                        />
                        <YAxis 
                            hide 
                        />
                        <Tooltip 
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                        />
                        <Bar 
                            dataKey="score" 
                            fill="#4A90E2" 
                            radius={[6, 6, 6, 6]} 
                            barSize={32}
                            activeBar={{ fill: '#FF9500' }}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-500/20">
                <h3 className="font-bold text-lg mb-2">Thử thách hàng ngày</h3>
                <p className="text-indigo-100 text-sm mb-4">Hoàn thành 5 bài tập Giải tích để nhận huy hiệu Siêu Trí Tuệ.</p>
                <button className="w-full py-2.5 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
                    Bắt đầu ngay
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
