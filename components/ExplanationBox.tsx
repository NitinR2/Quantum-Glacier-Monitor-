import React, { useState } from 'react';
import { askGeminiExplanation } from '../services/geminiService';
import { Bot, Loader2, BookOpen } from 'lucide-react';

interface ExplanationBoxProps {
  density: number;
  heightChange: number;
}

export const ExplanationBox: React.FC<ExplanationBoxProps> = ({ density, heightChange }) => {
  const [explanation, setExplanation] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleExplain = async () => {
    setLoading(true);
    const context = `Ice Density: ${density} kg/m^3, Height Change: ${heightChange} m.`;
    const result = await askGeminiExplanation("How does glacier mass loss affect local gravity readings?", context);
    setExplanation(result);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <Bot className="w-5 h-5 text-indigo-600" />
          AI Geophysicist
        </h3>
        {!explanation && (
           <button
           onClick={handleExplain}
           disabled={loading}
           className="text-sm px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg transition-colors font-medium flex items-center gap-2"
         >
           {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <BookOpen className="w-4 h-4"/>}
           Explain Physics
         </button>
        )}
      </div>

      <div className="flex-grow">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-40 text-slate-400 space-y-3">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
            <span className="text-sm">Consulting Gemini...</span>
          </div>
        ) : explanation ? (
          <div className="prose prose-slate prose-sm max-w-none animate-fade-in">
            <p className="leading-relaxed text-slate-700">{explanation}</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-40 text-slate-400 border-2 border-dashed border-slate-100 rounded-lg">
            <p className="text-sm text-center px-4">Click "Explain Physics" to learn about the Bouguer plate approximation.</p>
          </div>
        )}
      </div>
      
      {explanation && (
        <button 
            onClick={handleExplain}
            className="mt-4 w-full text-xs text-slate-500 hover:text-indigo-600 text-center"
        >
            Regenerate Explanation
        </button>
      )}
    </div>
  );
};