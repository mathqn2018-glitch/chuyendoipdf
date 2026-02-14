import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface MathRendererProps {
  content: string;
  className?: string;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ content, className = '' }) => {
  // Pre-process content to ensure MathJax friendly format if needed
  // This is a simple pass-through for now as Gemini usually outputs standard LaTeX
  
  return (
    <div className={`prose prose-slate max-w-none dark:prose-invert ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
            p: ({node, ...props}) => <p className="mb-4 leading-relaxed text-slate-800 dark:text-slate-200" {...props} />,
            h1: ({node, ...props}) => <h1 className="text-2xl font-bold mb-4 text-primary" {...props} />,
            h2: ({node, ...props}) => <h2 className="text-xl font-bold mb-3 text-primary" {...props} />,
            code: ({node, inline, className, children, ...props}: any) => {
                return !inline ? (
                   <pre className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg overflow-x-auto my-4">
                     <code className={className} {...props}>
                       {children}
                     </code>
                   </pre>
                ) : (
                  <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded text-sm font-mono text-red-500" {...props}>
                    {children}
                  </code>
                )
            }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
