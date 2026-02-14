import React, { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, Save, ExternalLink } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onSave: (key: string) => void;
  initialKey?: string;
  onClose?: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ isOpen, onSave, initialKey = '', onClose }) => {
  const [apiKey, setApiKey] = useState(initialKey);
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setApiKey(initialKey);
  }, [initialKey]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.length < 10) {
      setError('API Key có vẻ không hợp lệ (quá ngắn)');
      return;
    }
    setError('');
    onSave(apiKey);
    if(onClose) onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 dark:border-slate-700">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600">
                    <Key size={24} />
                </div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">Cấu hình API Key</h2>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
                Ứng dụng sử dụng Gemini API để xử lý thông minh. Key của bạn được lưu an toàn trên trình duyệt.
            </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Google Gemini API Key
            </label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full pl-4 pr-12 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all dark:text-white"
                placeholder="AIzaSy..."
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
              >
                {showKey ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {error && <p className="mt-2 text-sm text-red-500 flex items-center gap-1">⚠️ {error}</p>}
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 flex gap-3">
             <div className="shrink-0 text-blue-600 mt-0.5"><ExternalLink size={16} /></div>
             <div className="text-sm text-slate-600 dark:text-slate-300">
                Chưa có key? <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-blue-600 font-medium hover:underline">Lấy API Key miễn phí tại đây</a>
             </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                    Đóng
                </button>
            )}
            <button
              type="submit"
              disabled={!apiKey}
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium shadow-lg shadow-blue-500/20 transition-all active:scale-95"
            >
              <Save size={18} />
              Lưu cấu hình
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
