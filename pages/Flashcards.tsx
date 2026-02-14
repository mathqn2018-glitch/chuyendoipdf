import React, { useState } from 'react';
import { Flashcard } from '../types';
import { FlashcardComponent } from '../components/FlashcardComponent';
import { BookOpen, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

// Mock flashcards data
const MOCK_FLASHCARDS: Flashcard[] = [
    {
        id: '1',
        front: 'Công thức nghiệm phương trình bậc 2?',
        back: '$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$',
        subjectId: 'math-algebra',
        difficulty: 'medium',
        reviewCount: 0,
        correctCount: 0,
    },
    {
        id: '2',
        front: 'Đạo hàm của x^n là gì?',
        back: '$$(x^n)\' = nx^{n-1}$$',
        subjectId: 'math-calculus',
        difficulty: 'easy',
        reviewCount: 0,
        correctCount: 0,
    },
    {
        id: '3',
        front: 'Công thức Pythagore lượng giác?',
        back: '$$\\sin^2 x + \\cos^2 x = 1$$',
        subjectId: 'math-calculus',
        difficulty: 'easy',
        reviewCount: 0,
        correctCount: 0,
    },
    {
        id: '4',
        front: 'Diện tích hình tròn bán kính r?',
        back: '$$S = \\pi r^2$$',
        subjectId: 'math-geometry',
        difficulty: 'easy',
        reviewCount: 0,
        correctCount: 0,
    },
    {
        id: '5',
        front: 'Công thức tích phân từng phần?',
        back: '$$\\int u dv = uv - \\int v du$$',
        subjectId: 'math-calculus',
        difficulty: 'hard',
        reviewCount: 0,
        correctCount: 0,
    },
];

export const Flashcards: React.FC = () => {
    const [flashcards] = useState<Flashcard[]>(MOCK_FLASHCARDS);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [stats, setStats] = useState({ correct: 0, incorrect: 0 });

    const currentFlashcard = flashcards[currentIndex];

    const handleAnswer = (correct: boolean) => {
        setStats(prev => ({
            correct: prev.correct + (correct ? 1 : 0),
            incorrect: prev.incorrect + (correct ? 0 : 1),
        }));

        // Move to next flashcard
        if (currentIndex < flashcards.length - 1) {
            setTimeout(() => setCurrentIndex(prev => prev + 1), 300);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    const handleNext = () => {
        if (currentIndex < flashcards.length - 1) {
            setCurrentIndex(prev => prev + 1);
        }
    };

    const handleReset = () => {
        setCurrentIndex(0);
        setStats({ correct: 0, incorrect: 0 });
    };

    const isComplete = currentIndex === flashcards.length - 1 && (stats.correct + stats.incorrect) > 0;

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-10">
            <header>
                <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-3">
                    <BookOpen className="text-blue-500" size={32} />
                    Flashcards
                </h1>
                <p className="text-slate-500 dark:text-slate-400">
                    Ôn tập công thức và kiến thức với flashcards
                </p>
            </header>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-center">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Tiến độ</p>
                    <p className="text-2xl font-bold text-slate-800 dark:text-white">
                        {currentIndex + 1}/{flashcards.length}
                    </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl border border-green-200 dark:border-green-800 text-center">
                    <p className="text-sm text-green-600 dark:text-green-400 mb-1">Đúng</p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.correct}</p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-xl border border-red-200 dark:border-red-800 text-center">
                    <p className="text-sm text-red-600 dark:text-red-400 mb-1">Sai</p>
                    <p className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.incorrect}</p>
                </div>
            </div>

            {/* Flashcard */}
            {!isComplete ? (
                <div className="relative">
                    <FlashcardComponent flashcard={currentFlashcard} onAnswer={handleAnswer} />

                    {/* Navigation */}
                    <div className="flex items-center justify-between mt-6">
                        <button
                            onClick={handlePrevious}
                            disabled={currentIndex === 0}
                            className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronLeft size={24} />
                        </button>

                        <div className="flex gap-2">
                            {flashcards.map((_, index) => (
                                <div
                                    key={index}
                                    className={`w-2 h-2 rounded-full transition-colors ${index === currentIndex
                                            ? 'bg-blue-600'
                                            : index < currentIndex
                                                ? 'bg-green-500'
                                                : 'bg-slate-300 dark:bg-slate-600'
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={handleNext}
                            disabled={currentIndex === flashcards.length - 1}
                            className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>
            ) : (
                <div className="text-center py-12">
                    <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-green-500/30 mb-6 mx-auto">
                        <BookOpen size={48} />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Hoàn thành!</h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8 text-lg">
                        Bạn đã ôn tập xong {flashcards.length} flashcards
                    </p>
                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={handleReset}
                            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/25 transition-colors"
                        >
                            Làm lại
                        </button>
                    </div>
                </div>
            )}

            {/* Add Flashcard Button */}
            <button className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center">
                <Plus size={24} />
            </button>
        </div>
    );
};
