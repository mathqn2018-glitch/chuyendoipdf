import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, AppSettings } from '../types';
import { Send, Bot, User, Trash2, StopCircle } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { MathRenderer } from '../components/MathRenderer';

interface TutorProps {
  settings: AppSettings;
  setApiKeyModalOpen: (open: boolean) => void;
}

export const Tutor: React.FC<TutorProps> = ({ settings, setApiKeyModalOpen }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: 'Chào bạn! Mình là AI Gia sư Toán học. Bạn cần giúp đỡ về bài tập nào hôm nay? Hãy nhập câu hỏi hoặc dán công thức vào đây nhé.',
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    if (!settings.apiKey) {
      setApiKeyModalOpen(true);
      return;
    }

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Build context from previous messages (last 5)
      const context = messages.slice(-5).map(m => `${m.role === 'user' ? 'Học sinh' : 'Gia sư'}: ${m.content}`).join('\n');
      const prompt = `Bạn là một gia sư toán học ân cần và thông minh. Hãy giải đáp câu hỏi sau của học sinh. Sử dụng LaTeX cho công thức toán (trong dấu $$). Giải thích từng bước dễ hiểu. \n\nLịch sử chat:\n${context}\n\nHọc sinh: ${userMsg.content}\nGia sư:`;

      const responseText = await getGeminiResponse(prompt, settings.apiKey, settings.selectedModel);
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: responseText,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error: any) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: `Xin lỗi, đã có lỗi xảy ra: ${error.message}. Vui lòng kiểm tra API Key hoặc thử lại sau.`,
        timestamp: Date.now(),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([messages[0]]);
  };

  return (
    <div className="h-full flex flex-col animate-fade-in max-h-[calc(100vh-140px)] lg:max-h-[calc(100vh-100px)]">
        <div className="flex items-center justify-between mb-4 shrink-0">
             <div>
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">AI Gia Sư</h1>
                <p className="text-sm text-slate-500">Hỏi đáp & Giải bài tập 24/7</p>
             </div>
             <button 
                onClick={handleClearChat}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                title="Xóa lịch sử chat"
             >
                <Trash2 size={20} />
             </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col">
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'}`}>
                            {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                        </div>
                        <div className={`max-w-[85%] lg:max-w-[70%] p-4 rounded-2xl ${
                            msg.role === 'user' 
                                ? 'bg-blue-600 text-white rounded-tr-sm' 
                                : msg.isError 
                                    ? 'bg-red-50 border border-red-200 text-red-600'
                                    : 'bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-tl-sm'
                        }`}>
                            {msg.role === 'user' ? (
                                <p className="whitespace-pre-wrap">{msg.content}</p>
                            ) : (
                                <MathRenderer content={msg.content} />
                            )}
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center shrink-0">
                             <Bot size={20} />
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl rounded-tl-sm border border-slate-100 dark:border-slate-700 flex gap-1 items-center">
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700">
                <div className="relative flex items-end gap-2 bg-slate-50 dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-700 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Nhập câu hỏi toán học của bạn..."
                        className="w-full bg-transparent border-none focus:ring-0 resize-none max-h-32 min-h-[44px] py-2.5 px-3 text-slate-800 dark:text-white placeholder:text-slate-400"
                        rows={1}
                        style={{ height: 'auto', minHeight: '44px' }}
                    />
                    <button 
                        onClick={handleSend}
                        disabled={!input.trim() || isLoading}
                        className="p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-lg transition-colors shadow-sm mb-[1px]"
                    >
                        {isLoading ? <StopCircle size={20} /> : <Send size={20} />}
                    </button>
                </div>
                <p className="text-xs text-center text-slate-400 mt-2">
                    AI có thể mắc lỗi. Hãy kiểm tra lại thông tin quan trọng.
                </p>
            </div>
        </div>
    </div>
  );
};