import React from 'react';
import { Copy, Check, X } from 'lucide-react';

interface TranslationAreaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  readOnly?: boolean;
  active?: boolean;
}

const TranslationArea: React.FC<TranslationAreaProps> = ({
  label,
  value,
  onChange,
  placeholder,
  readOnly = false,
  active = false,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div 
      className={`
        relative flex flex-col h-full bg-white rounded-2xl shadow-sm border transition-all duration-300
        ${active ? 'border-indigo-500 ring-1 ring-indigo-500 shadow-md' : 'border-slate-200 hover:border-indigo-200'}
      `}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
        <h3 className={`text-sm font-semibold tracking-wide uppercase ${active ? 'text-indigo-600' : 'text-slate-500'}`}>
          {label}
        </h3>
        <div className="flex items-center gap-2">
           {value && !readOnly && (
            <button
              onClick={handleClear}
              className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
              title="Clear text"
              type="button"
            >
              <X size={16} />
            </button>
          )}
          <button
            onClick={handleCopy}
            disabled={!value}
            className={`
              p-1.5 rounded-md transition-colors flex items-center gap-1
              ${copied 
                ? 'text-green-600 bg-green-50' 
                : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
              }
              ${!value ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
            title="Copy to clipboard"
            type="button"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 w-full p-4 bg-transparent border-none resize-none focus:ring-0 text-slate-700 text-lg leading-relaxed placeholder:text-slate-300 font-mono"
        placeholder={placeholder}
        spellCheck={false}
      />
    </div>
  );
};

export default TranslationArea;
