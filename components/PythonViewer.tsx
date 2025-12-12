import React, { useState } from 'react';
import { PYTHON_SCRIPT_TEMPLATE, QUANTUM_VIZ_SCRIPT } from '../constants';
import { FileCode, Copy, Check, BarChart3, Calculator } from 'lucide-react';

export const PythonViewer: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [activeScript, setActiveScript] = useState<'model' | 'viz'>('model');

  const currentCode = activeScript === 'model' ? PYTHON_SCRIPT_TEMPLATE : QUANTUM_VIZ_SCRIPT;
  const currentFilename = activeScript === 'model' ? 'glacier_model.py' : 'viz_quantum_advantage.py';

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-800 h-full flex flex-col">
      {/* Header with Controls */}
      <div className="bg-slate-800 p-2 flex flex-col sm:flex-row items-center justify-between border-b border-slate-700 gap-3 sm:gap-0">
        
        {/* File Tabs */}
        <div className="flex bg-slate-900/50 p-1 rounded-lg">
           <button
             onClick={() => setActiveScript('model')}
             className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
               activeScript === 'model' 
                 ? 'bg-emerald-500/10 text-emerald-400 shadow-sm border border-emerald-500/20' 
                 : 'text-slate-400 hover:text-slate-200'
             }`}
           >
             <Calculator className="w-3.5 h-3.5" />
             Model Logic
           </button>
           <button
             onClick={() => setActiveScript('viz')}
             className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
               activeScript === 'viz' 
                 ? 'bg-indigo-500/10 text-indigo-400 shadow-sm border border-indigo-500/20' 
                 : 'text-slate-400 hover:text-slate-200'
             }`}
           >
             <BarChart3 className="w-3.5 h-3.5" />
             Visualization
           </button>
        </div>

        {/* File Info & Copy */}
        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end px-2 sm:px-0">
          <div className="flex items-center gap-2">
            <FileCode className={`w-4 h-4 ${activeScript === 'model' ? 'text-emerald-400' : 'text-indigo-400'}`} />
            <span className="text-slate-300 font-mono text-xs">{currentFilename}</span>
          </div>
          <button
            onClick={handleCopy}
            className="text-xs flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors px-2 py-1 rounded hover:bg-slate-700"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="overflow-auto p-4 flex-grow bg-[#0d1117] custom-scrollbar">
        <pre className="text-xs sm:text-sm font-mono text-slate-300 leading-relaxed">
            <code>
                {currentCode.split('\n').map((line, i) => (
                    <div key={i} className="table-row">
                         <span className="table-cell select-none text-slate-600 text-right pr-4 w-8">{i + 1}</span>
                         <span className="table-cell whitespace-pre-wrap">{line}</span>
                    </div>
                ))}
            </code>
        </pre>
      </div>
    </div>
  );
};