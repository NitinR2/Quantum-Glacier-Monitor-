import React, { useState, useEffect, useMemo } from 'react';
import { G, M_S2_TO_MICROGAL, DEFAULT_DENSITY, DEFAULT_HEIGHT_CHANGE, QUANTUM_K, QUANTUM_T } from './constants';
import { Visualizer } from './components/Visualizer';
import { ExplanationBox } from './components/ExplanationBox';
import { PythonViewer } from './components/PythonViewer';
import { CalculationResult } from './types';
import { Calculator, Info, Settings2, Github, Scale, Atom } from 'lucide-react';

const App: React.FC = () => {
  const [density, setDensity] = useState<number>(DEFAULT_DENSITY);
  const [heightChange, setHeightChange] = useState<number>(DEFAULT_HEIGHT_CHANGE);
  const [activeTab, setActiveTab] = useState<'interactive' | 'code'>('interactive');

  const result: CalculationResult = useMemo(() => {
    // Formula: Δg = 2πGρh
    const deltaG_SI = 2 * Math.PI * G * density * heightChange;
    const deltaG_MicroGal = deltaG_SI * M_S2_TO_MICROGAL;
    
    // Quantum Sensor Formula: ΔΦ = k * Δg * T^2
    const phaseShift = QUANTUM_K * deltaG_SI * Math.pow(QUANTUM_T, 2);
    
    return { deltaG_SI, deltaG_MicroGal, phaseShift };
  }, [density, heightChange]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Scale className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">GlacierGrav</h1>
          </div>
          
          <nav className="flex space-x-4">
             <button 
                onClick={() => setActiveTab('interactive')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'interactive' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:text-slate-900'}`}
             >
                Interactive Model
             </button>
             <button 
                onClick={() => setActiveTab('code')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'code' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:text-slate-900'}`}
             >
                Python Script
             </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {activeTab === 'interactive' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Left Column: Controls & Results */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Calculator Card */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
                <Calculator className="w-4 h-4 text-indigo-500" />
                <h2 className="font-semibold text-slate-800">Parameters</h2>
              </div>
              
              <div className="p-6 space-y-8">
                {/* Density Input */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-slate-700">Ice Density (<span className="font-serif italic">ρ</span>)</label>
                    <span className="text-sm font-mono text-slate-500 bg-slate-100 px-2 rounded">{density} kg/m³</span>
                  </div>
                  <input
                    type="range"
                    min="800"
                    max="1000"
                    step="10"
                    value={density}
                    onChange={(e) => setDensity(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>800 (Firn/Snow)</span>
                    <span>1000 (Water)</span>
                  </div>
                </div>

                {/* Height Change Input */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-slate-700">Height Change (<span className="font-serif italic">h</span>)</label>
                    <span className={`text-sm font-mono px-2 rounded ${heightChange < 0 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                      {heightChange > 0 ? '+' : ''}{heightChange.toFixed(1)} m
                    </span>
                  </div>
                  <input
                    type="range"
                    min="-10"
                    max="10"
                    step="0.1"
                    value={heightChange}
                    onChange={(e) => setHeightChange(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>-10m (Loss)</span>
                    <span>0m</span>
                    <span>+10m (Gain)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Card */}
            <div className="bg-white rounded-xl shadow-lg border border-indigo-100 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
              <div className="p-6">
                <h2 className="text-sm uppercase tracking-wide text-slate-500 font-semibold mb-4">Gravity Change (Δg)</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <div className="text-3xl font-bold text-slate-900 font-mono tracking-tight">
                      {result.deltaG_MicroGal.toFixed(2)}
                    </div>
                    <div className="text-sm text-indigo-600 font-medium mt-1">MicroGals (µGal)</div>
                  </div>
                  
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex flex-col justify-center">
                    <div className="text-lg font-mono text-slate-600">
                      {result.deltaG_SI.toExponential(4)}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">m/s² (SI Units)</div>
                  </div>
                </div>

                {/* Quantum Sensor Section */}
                <div className="border-t border-slate-100 pt-5">
                   <div className="flex items-center gap-2 mb-3 text-indigo-900">
                      <Atom className="w-4 h-4" />
                      <h3 className="text-sm font-semibold uppercase tracking-wide">Quantum Sensor Model</h3>
                   </div>
                   <div className="bg-indigo-50/50 p-4 rounded-lg border border-indigo-100 flex items-center justify-between">
                      <div>
                          <div className="text-2xl font-bold text-indigo-900 font-mono">
                             {result.phaseShift.toExponential(4)}
                          </div>
                          <div className="text-xs text-indigo-700 mt-1">
                             Phase Shift (ΔΦ in rad)
                          </div>
                      </div>
                      <div className="text-[10px] text-indigo-400 text-right">
                        T = {QUANTUM_T.toFixed(1)}s <br/> k = {QUANTUM_K.toFixed(1)}
                      </div>
                   </div>
                   <p className="mt-3 text-xs text-slate-400">
                     Modeled phase shift for a cold-atom interferometer. Larger magnitude = easier detection.
                   </p>
                </div>

              </div>
            </div>
            
             {/* Formula Display */}
             <div className="bg-slate-900 rounded-xl p-6 text-slate-300 font-mono text-sm shadow-sm space-y-6">
                <div>
                  <div className="text-slate-500 text-xs uppercase mb-2">Bouguer Plate Formula</div>
                  <div className="flex justify-center text-lg md:text-xl py-2">
                      Δg = 2πGρh
                  </div>
                </div>
                
                <div className="border-t border-slate-700 pt-4">
                  <div className="text-slate-500 text-xs uppercase mb-2">Quantum Phase Shift</div>
                  <div className="flex justify-center text-lg md:text-xl py-2 text-indigo-300">
                      ΔΦ = k · Δg · T²
                  </div>
                </div>
             </div>

          </div>

          {/* Right Column: Visualization & AI */}
          <div className="lg:col-span-7 flex flex-col gap-6">
             <div className="flex-grow min-h-[300px]">
                <Visualizer heightChange={heightChange} />
             </div>
             <div className="min-h-[200px]">
                <ExplanationBox density={density} heightChange={heightChange} />
             </div>
          </div>
        </div>
        ) : (
          <div className="h-full">
            <PythonViewer />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;