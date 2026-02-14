import React, { useState } from 'react';
import { Subject, Question } from '../types';
import { MOCK_QUESTIONS } from '../constants';
import { MathRenderer } from '../components/MathRenderer';
import { ChevronRight, CheckCircle2, XCircle, RefreshCw, ArrowLeft } from 'lucide-react';

interface QuizProps {
  subjectId: string;
  onBack: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ subjectId, onBack }) => {
  const questions = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // If no questions found for demo
  if (questions.length === 0) {
      return (
          <div className="flex flex-col items-center justify-center h-full text-center">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Chưa có dữ liệu</h2>
              <p className="text-slate-500 mb-4">Chủ đề này chưa có câu hỏi mẫu.</p>
              <button onClick={onBack} className="text-blue-600 font-medium hover:underline">Quay lại</button>
          </div>
      )
  }

  const currentQ = questions[currentQIndex];

  const handleOptionSelect = (index: number) => {
    if (!isSubmitted) setSelectedOption(index);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    if (currentQ.options && currentQ.options[selectedOption!] === currentQ.correctAnswer) {
        setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQIndex < questions.length - 1) {
        setCurrentQIndex(prev => prev + 1);
        setSelectedOption(null);
        setIsSubmitted(false);
    } else {
        setShowResult(true);
    }
  };

  if (showResult) {
      return (
          <div className="flex flex-col items-center justify-center h-full animate-fade-in max-w-lg mx-auto text-center">
              <div className="w-24 h-24 bg-gradient-to-tr from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-green-500/30 mb-6">
                  <CheckCircle2 size={48} />
              </div>
              <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Hoàn thành!</h2>
              <p className="text-slate-500 dark:text-slate-400 mb-8 text-lg">Bạn đã trả lời đúng <span className="text-blue-600 font-bold">{score}/{questions.length}</span> câu hỏi.</p>
              
              <div className="flex gap-4 w-full">
                  <button onClick={onBack} className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                      Về trang chủ
                  </button>
                  <button onClick={() => {
                      setShowResult(false);
                      setCurrentQIndex(0);
                      setScore(0);
                      setSelectedOption(null);
                      setIsSubmitted(false);
                  }} className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-colors flex items-center justify-center gap-2">
                      <RefreshCw size={18} /> Làm lại
                  </button>
              </div>
          </div>
      );
  }

  return (
    <div className="max-w-3xl mx-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
            <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors">
                <ArrowLeft size={24} />
            </button>
            <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-400">Câu {currentQIndex + 1}/{questions.length}</span>
                <div className="w-32 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-blue-500 transition-all duration-300" 
                        style={{ width: `${((currentQIndex + 1) / questions.length) * 100}%` }}
                    />
                </div>
            </div>
        </div>

        {/* Question Card */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 md:p-10 mb-6">
            <h3 className="text-lg font-medium text-slate-400 mb-4 uppercase tracking-wide">Câu hỏi</h3>
            <div className="text-xl md:text-2xl font-semibold text-slate-800 dark:text-white mb-8">
                <MathRenderer content={currentQ.content} />
            </div>

            <div className="space-y-3">
                {currentQ.options?.map((option, index) => {
                    let stateClass = "border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-slate-700";
                    if (selectedOption === index) {
                        stateClass = "border-blue-500 bg-blue-50 dark:bg-blue-900/20 ring-1 ring-blue-500";
                    }
                    if (isSubmitted) {
                         if (option === currentQ.correctAnswer) {
                             stateClass = "border-green-500 bg-green-50 dark:bg-green-900/20 ring-1 ring-green-500";
                         } else if (selectedOption === index) {
                             stateClass = "border-red-500 bg-red-50 dark:bg-red-900/20 ring-1 ring-red-500";
                         } else {
                             stateClass = "opacity-50 grayscale";
                         }
                    }

                    return (
                        <button
                            key={index}
                            onClick={() => handleOptionSelect(index)}
                            disabled={isSubmitted}
                            className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between group ${stateClass}`}
                        >
                            <span className="font-medium text-slate-700 dark:text-slate-200">
                                <MathRenderer content={option} className="!m-0 text-base" />
                            </span>
                            {isSubmitted && option === currentQ.correctAnswer && <CheckCircle2 className="text-green-500" />}
                            {isSubmitted && selectedOption === index && option !== currentQ.correctAnswer && <XCircle className="text-red-500" />}
                        </button>
                    )
                })}
            </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between">
            {isSubmitted && (
                <div className={`text-sm font-medium px-4 py-2 rounded-lg ${currentQ.options![selectedOption!] === currentQ.correctAnswer ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'}`}>
                    {currentQ.options![selectedOption!] === currentQ.correctAnswer ? 'Chính xác! 🎉' : 'Chưa đúng rồi 😅'}
                </div>
            )}
            
            <button
                onClick={isSubmitted ? handleNext : handleSubmit}
                disabled={selectedOption === null}
                className="ml-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2"
            >
                {isSubmitted ? (currentQIndex === questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo') : 'Kiểm tra'}
                <ChevronRight size={20} />
            </button>
        </div>
        
        {isSubmitted && (
            <div className="mt-6 p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 animate-fade-in">
                <h4 className="font-bold text-slate-800 dark:text-white mb-2">Giải thích:</h4>
                <div className="text-slate-600 dark:text-slate-400">
                     <MathRenderer content={currentQ.explanation} />
                </div>
            </div>
        )}
    </div>
  );
};
