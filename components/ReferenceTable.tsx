import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';

const ReferenceTable: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const mappings = [
    { char: 'SPACE', code: '00' },
    { char: 'A', code: '01' }, { char: 'B', code: '02' }, { char: 'C', code: '03' },
    { char: 'D', code: '04' }, { char: 'E', code: '05' }, { char: 'F', code: '06' },
    { char: 'G', code: '07' }, { char: 'H', code: '08' }, { char: 'I', code: '09' },
    { char: 'J', code: '10' }, { char: 'K', code: '11' }, { char: 'L', code: '12' },
    { char: 'M', code: '13' }, { char: 'N', code: '14' }, { char: 'O', code: '15' },
    { char: 'P', code: '16' }, { char: 'Q', code: '17' }, { char: 'R', code: '18' },
    { char: 'S', code: '19' }, { char: 'T', code: '20' }, { char: 'U', code: '21' },
    { char: 'V', code: '22' }, { char: 'W', code: '23' }, { char: 'X', code: '24' },
    { char: 'Y', code: '25' }, { char: 'Z', code: '26' },
    { char: '.', code: '27' }, { char: '?', code: '28' }, { char: '!', code: '29' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 mb-12">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center gap-2 w-full py-2 text-slate-500 hover:text-indigo-600 transition-colors text-sm font-medium"
      >
        {isOpen ? (
          <>
            <ChevronUp size={16} /> Hide Cipher Reference
          </>
        ) : (
          <>
            <Info size={16} /> Show Cipher Reference
            <ChevronDown size={16} /> 
          </>
        )}
      </button>

      <div 
        className={`
          grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 mt-4 
          overflow-hidden transition-all duration-500 ease-in-out
          ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        {mappings.map((item) => (
          <div 
            key={item.char} 
            className="flex items-center justify-between px-3 py-2 bg-white rounded-lg border border-slate-200 shadow-sm text-sm"
          >
            <span className="font-bold text-slate-700">{item.char}</span>
            <span className="font-mono text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">{item.code}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReferenceTable;
