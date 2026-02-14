import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, ArrowRight, Copy, Check, FileText, Loader2, Sparkles, FileType } from 'lucide-react';
import { getGeminiResponse } from '../services/geminiService';
import { AppSettings } from '../types';
import { MathRenderer } from '../components/MathRenderer';

interface ConverterProps {
  settings: AppSettings;
  setApiKeyModalOpen: (open: boolean) => void;
}

export const Converter: React.FC<ConverterProps> = ({ settings, setApiKeyModalOpen }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleProcess = async () => {
    if (!selectedFile || !previewUrl) return;
    if (!settings.apiKey) {
        setApiKeyModalOpen(true);
        return;
    }

    setIsProcessing(true);
    try {
        const base64Data = previewUrl.split(',')[1];
        const prompt = "Hãy nhận diện toàn bộ nội dung toán học trong tài liệu này (hình ảnh hoặc PDF). Trả về kết quả dưới dạng Markdown. Các công thức toán học hãy để trong dấu $$ (cho block math) hoặc $ (cho inline math) để tương thích LaTeX. Giữ nguyên cấu trúc đề bài nếu có. Không cần lời chào.";
        
        const text = await getGeminiResponse(
            prompt, 
            settings.apiKey, 
            'gemini-2.5-flash', // Vision capable model
            { mimeType: selectedFile.type, data: base64Data }
        );
        
        setResult(text);
    } catch (error: any) {
        alert("Lỗi xử lý: " + error.message);
    } finally {
        setIsProcessing(false);
    }
  };

  const handleCopy = () => {
    if (result) {
        navigator.clipboard.writeText(result);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="h-full flex flex-col animate-fade-in pb-10">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
            <Sparkles className="text-secondary" />
            Scan & Chuyển đổi Toán học
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
            Tải lên ảnh hoặc file PDF đề bài, công thức viết tay. AI sẽ chuyển đổi sang LaTeX/Word cho bạn.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
        {/* Input Column */}
        <div className="flex flex-col gap-6">
            <div 
                className={`flex-1 min-h-[300px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-8 transition-colors cursor-pointer relative overflow-hidden group ${selectedFile ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' : 'border-slate-300 dark:border-slate-700 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
                onClick={() => fileInputRef.current?.click()}
            >
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*,application/pdf" 
                    className="hidden" 
                />
                
                {previewUrl && selectedFile ? (
                    selectedFile.type === 'application/pdf' ? (
                        <div className="flex flex-col items-center justify-center text-center animate-fade-in">
                             <div className="w-20 h-20 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                                <FileType size={40} />
                             </div>
                             <p className="text-lg font-bold text-slate-800 dark:text-white mb-1">{selectedFile.name}</p>
                             <p className="text-sm text-slate-500">PDF Document • {(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                             <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    fileInputRef.current?.click();
                                }}
                                className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-700"
                             >
                                Chọn file khác
                             </button>
                        </div>
                    ) : (
                        <img src={previewUrl} alt="Preview" className="max-w-full max-h-[400px] object-contain rounded-lg shadow-md animate-fade-in" />
                    )
                ) : (
                    <>
                        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Upload size={32} />
                        </div>
                        <p className="text-lg font-medium text-slate-700 dark:text-slate-300">Nhấn để tải lên</p>
                        <p className="text-sm text-slate-400 mt-1">Hỗ trợ JPG, PNG, PDF (Max 5MB)</p>
                    </>
                )}
            </div>

            <button 
                onClick={handleProcess}
                disabled={!selectedFile || isProcessing}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-500/25 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
            >
                {isProcessing ? (
                    <>
                        <Loader2 className="animate-spin" />
                        Đang phân tích...
                    </>
                ) : (
                    <>
                        Chuyển đổi ngay
                        <ArrowRight size={20} />
                    </>
                )}
            </button>
        </div>

        {/* Output Column */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col overflow-hidden h-[600px] lg:h-auto">
            <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-semibold">
                    <FileText size={20} className="text-blue-500" />
                    Kết quả nhận diện
                </div>
                {result && (
                    <button 
                        onClick={handleCopy}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400 rounded-lg transition-colors"
                    >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        {copied ? 'Đã copy' : 'Copy LaTeX'}
                    </button>
                )}
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto bg-white dark:bg-slate-800">
                {result ? (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Hiển thị (Preview)</h3>
                            <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                                <MathRenderer content={result} />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Mã nguồn (Source Code)</h3>
                            <pre className="p-4 bg-slate-900 text-slate-300 rounded-xl text-sm font-mono overflow-x-auto whitespace-pre-wrap">
                                {result}
                            </pre>
                        </div>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400">
                        <ImageIcon size={48} className="mb-4 opacity-20" />
                        <p>Kết quả sẽ hiển thị tại đây sau khi xử lý</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};
