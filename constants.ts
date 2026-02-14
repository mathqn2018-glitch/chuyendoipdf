import { Subject, Question } from './types';
import { Calculator, Sigma, Activity, Boxes, Triangle } from 'lucide-react';

export const AI_MODELS = [
  { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash (Nhanh)' },
  { id: 'gemini-3-flash-preview', name: 'Gemini 3.0 Flash (Cân bằng)' },
  { id: 'gemini-3-pro-preview', name: 'Gemini 3.0 Pro (Thông minh nhất)' },
];

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 'math-algebra',
    name: 'Đại số tuyến tính',
    icon: 'Calculator',
    description: 'Ma trận, định thức và hệ phương trình.',
    questionsCount: 15,
    color: 'bg-blue-500',
  },
  {
    id: 'math-calculus',
    name: 'Giải tích 1',
    icon: 'Sigma',
    description: 'Giới hạn, đạo hàm và tích phân cơ bản.',
    questionsCount: 20,
    color: 'bg-orange-500',
  },
  {
    id: 'math-geometry',
    name: 'Hình học không gian',
    icon: 'Triangle',
    description: 'Hình chóp, lăng trụ và mặt cầu.',
    questionsCount: 12,
    color: 'bg-green-500',
  },
  {
    id: 'math-statistics',
    name: 'Xác suất thống kê',
    icon: 'Activity',
    description: 'Biến ngẫu nhiên và phân phối xác suất.',
    questionsCount: 18,
    color: 'bg-purple-500',
  },
];

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 'q1',
    subjectId: 'math-calculus',
    content: 'Tính giới hạn: $$\\lim_{x \\to 0} \\frac{\\sin x}{x}$$',
    type: 'multiple-choice',
    options: ['0', '1', '\\infty', 'Không tồn tại'],
    correctAnswer: '1',
    explanation: 'Đây là giới hạn cơ bản quan trọng nhất trong lượng giác.',
    difficulty: 'easy',
  },
  {
    id: 'q2',
    subjectId: 'math-algebra',
    content: 'Cho ma trận $$A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$$. Tính định thức của A?',
    type: 'multiple-choice',
    options: ['-2', '2', '10', '0'],
    correctAnswer: '-2',
    explanation: 'Det(A) = 1*4 - 2*3 = 4 - 6 = -2.',
    difficulty: 'medium',
  },
];
