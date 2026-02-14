import React, { useState } from 'react';
import { BookMarked, Search, Copy, Check, Star } from 'lucide-react';
import { MathRenderer } from '../components/MathRenderer';
import { FORMULA_LIBRARY, getAllCategories, getFormulasByCategory, searchFormulas, Formula } from '../utils/formulas';

export const FormulaLibrary: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [favorites, setFavorites] = useState<Set<string>>(new Set());

    const categories = getAllCategories();

    const displayedFormulas = searchQuery
        ? searchFormulas(searchQuery)
        : selectedCategory === 'all'
            ? FORMULA_LIBRARY
            : getFormulasByCategory(selectedCategory);

    const handleCopy = (formula: Formula) => {
        navigator.clipboard.writeText(formula.latex);
        setCopiedId(formula.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const toggleFavorite = (id: string) => {
        setFavorites(prev => {
            const newFavorites = new Set(prev);
            if (newFavorites.has(id)) {
                newFavorites.delete(id);
            } else {
                newFavorites.add(id);
            }
            return newFavorites;
        });
    };

    return (
        <div className="space-y-8 animate-fade-in pb-10">
            <header>
                <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-3">
                    <BookMarked className="text-purple-500" size={32} />
                    Thư viện Công thức
                </h1>
                <p className="text-slate-500 dark:text-slate-400">
                    Tra cứu và lưu các công thức toán học quan trọng
                </p>
            </header>

            {/* Search */}
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm kiếm công thức..."
                    className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-slate-800 dark:text-white"
                />
            </div>

            {/* Category Filter */}
            <div className="flex gap-3 overflow-x-auto pb-2">
                <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${selectedCategory === 'all'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                >
                    Tất cả
                </button>
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${selectedCategory === category
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Formula Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {displayedFormulas.map(formula => (
                    <div
                        key={formula.id}
                        className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow"
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                                <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded">
                                    {formula.category}
                                </span>
                                <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-2">
                                    {formula.name}
                                </h3>
                            </div>
                            <button
                                onClick={() => toggleFavorite(formula.id)}
                                className={`p-2 rounded-lg transition-colors ${favorites.has(formula.id)
                                        ? 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30'
                                        : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                                    }`}
                            >
                                <Star size={20} fill={favorites.has(formula.id) ? 'currentColor' : 'none'} />
                            </button>
                        </div>

                        {/* Formula */}
                        <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4 mb-4">
                            <MathRenderer content={`$$${formula.latex}$$`} />
                        </div>

                        {/* Description */}
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                            {formula.description}
                        </p>

                        {/* Variables */}
                        {formula.variables.length > 0 && (
                            <div className="mb-4">
                                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                                    Ký hiệu:
                                </p>
                                <div className="space-y-1">
                                    {formula.variables.map((v, i) => (
                                        <div key={i} className="text-sm text-slate-600 dark:text-slate-400">
                                            <span className="font-mono font-bold">{v.symbol}</span>: {v.meaning}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Example */}
                        {formula.example && (
                            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                                <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-1">
                                    Ví dụ:
                                </p>
                                <p className="text-sm text-blue-800 dark:text-blue-300">{formula.example}</p>
                            </div>
                        )}

                        {/* Copy Button */}
                        <button
                            onClick={() => handleCopy(formula)}
                            className="w-full py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                        >
                            {copiedId === formula.id ? (
                                <>
                                    <Check size={16} />
                                    Đã copy
                                </>
                            ) : (
                                <>
                                    <Copy size={16} />
                                    Copy LaTeX
                                </>
                            )}
                        </button>
                    </div>
                ))}
            </div>

            {/* No Results */}
            {displayedFormulas.length === 0 && (
                <div className="text-center py-12 text-slate-400">
                    <BookMarked size={48} className="mx-auto mb-4 opacity-20" />
                    <p>Không tìm thấy công thức nào</p>
                </div>
            )}
        </div>
    );
};
