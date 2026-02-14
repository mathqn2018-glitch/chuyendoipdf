import React, { useState } from 'react';
import { Flashcard } from '../types';
import { RotateCcw } from 'lucide-react';

interface FlashcardComponentProps {
    flashcard: Flashcard;
    onAnswer: (correct: boolean) => void;
}

export const FlashcardComponent: React.FC<FlashcardComponentProps> = ({ flashcard, onAnswer }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    const handleAnswer = (correct: boolean) => {
        onAnswer(correct);
        setIsFlipped(false);
    };

    return (
        <div className="perspective-1000">
            <div
                className={`relative w-full h-96 transition-transform duration-500 transform-style-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''
                    }`}
                onClick={handleFlip}
            >
                {/* Front */}
                <div className={`absolute inset-0 backface-hidden ${isFlipped ? 'invisible' : 'visible'}`}>
                    <div className="h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 flex flex-col items-center justify-center text-white shadow-2xl">
                        <p className="text-sm uppercase tracking-wide text-blue-100 mb-4">Câu hỏi</p>
                        <div className="text-2xl font-bold text-center mb-8">{flashcard.front}</div>
                        <div className="mt-auto flex items-center gap-2 text-blue-100">
                            <RotateCcw size={16} />
                            <span className="text-sm">Nhấn để xem đáp án</span>
                        </div>
                    </div>
                </div>

                {/* Back */}
                <div className={`absolute inset-0 backface-hidden rotate-y-180 ${isFlipped ? 'visible' : 'invisible'}`}>
                    <div className="h-full bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-8 flex flex-col items-center justify-center text-white shadow-2xl">
                        <p className="text-sm uppercase tracking-wide text-green-100 mb-4">Đáp án</p>
                        <div className="text-2xl font-bold text-center mb-8">{flashcard.back}</div>

                        {isFlipped && (
                            <div className="mt-auto flex gap-4 w-full">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleAnswer(false);
                                    }}
                                    className="flex-1 py-3 bg-red-500 hover:bg-red-600 rounded-xl font-bold transition-colors"
                                >
                                    Chưa nhớ
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleAnswer(true);
                                    }}
                                    className="flex-1 py-3 bg-white text-green-600 hover:bg-green-50 rounded-xl font-bold transition-colors"
                                >
                                    Đã nhớ
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
        </div>
    );
};
