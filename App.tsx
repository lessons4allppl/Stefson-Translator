import React, { useState, useCallback } from 'react';
import { ArrowRightLeft, Binary, Type } from 'lucide-react';
import TranslationArea from './components/TranslationArea';
import ReferenceTable from './components/ReferenceTable';
import { encodeToCipher, decodeToText } from './utils/cipher';

const App: React.FC = () => {
  const [textValue, setTextValue] = useState<string>('');
  const [cipherValue, setCipherValue] = useState<string>('');
  const [lastEdited, setLastEdited] = useState<'text' | 'cipher' | null>(null);

  // Handle Text Input Changes
  const handleTextChange = useCallback((newText: string) => {
    setTextValue(newText);
    setLastEdited('text');
    const encoded = encodeToCipher(newText);
    setCipherValue(encoded);
  }, []);

  // Handle Cipher Input Changes
  const handleCipherChange = useCallback((newCipher: string) => {
    // Allow only digits and whitespace in the UI for cleaner input
    const sanitizedInput = newCipher.replace(/[^0-9\s]/g, '');
    setCipherValue(sanitizedInput);
    setLastEdited('cipher');
    
    // Decode logic handles whitespace stripping internally
    const decoded = decodeToText(sanitizedInput);
    setTextValue(decoded);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <ArrowRightLeft size={18} />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Cipher<span className="font-light text-slate-900">Translator</span>
            </h1>
          </div>
          <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            A=01 • Space=00
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            Bidirectional Translation
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Type in either box to translate instantly. Characters like <code className="bg-slate-200 px-1 rounded text-slate-800">'</code> or <code className="bg-slate-200 px-1 rounded text-slate-800">;</code> are ignored during encoding.
          </p>
        </div>

        {/* Translation Interface */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 h-[500px]">
          
          {/* Text Input Side */}
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 mb-2 px-1">
              <Type size={16} className="text-indigo-500" />
              <span className="text-sm font-medium text-slate-500">Standard Text</span>
            </div>
            <TranslationArea 
              label="Text Input"
              value={textValue}
              onChange={handleTextChange}
              placeholder="Type standard text here (e.g., Hello World)..."
              active={lastEdited === 'text'}
            />
          </div>

          {/* Divider for Mobile / Spacer for Desktop */}
          <div className="md:hidden flex items-center justify-center text-slate-300 py-2">
            <ArrowRightLeft className="rotate-90" />
          </div>

          {/* Cipher Input Side */}
          <div className="flex flex-col h-full">
             <div className="flex items-center gap-2 mb-2 px-1">
              <Binary size={16} className="text-indigo-500" />
              <span className="text-sm font-medium text-slate-500">Numeric Cipher</span>
            </div>
            <TranslationArea 
              label="Cipher Output"
              value={cipherValue}
              onChange={handleCipherChange}
              placeholder="Type numeric cipher here (e.g., 0805121215)..."
              active={lastEdited === 'cipher'}
            />
          </div>
        </div>

        {/* Reference Table */}
        <ReferenceTable />

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Numeric Cipher Translator. All calculations performed locally.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
