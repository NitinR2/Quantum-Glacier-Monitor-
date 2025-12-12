import React from 'react';

interface VisualizerProps {
  heightChange: number;
}

export const Visualizer: React.FC<VisualizerProps> = ({ heightChange }) => {
  // Visual scaling
  const maxVisualHeight = 100; // pixels
  const baseIceHeight = 60; // pixels (representing the starting state before change)
  
  // Scale the visual impact. We exaggerate the visual movement for the UI
  // because 1m loss on a 100m glacier is small visually, but we want to show the concept of "change".
  // Let's assume the slider allows +/- 10m.
  const visualDelta = heightChange * 5; 
  const currentIceHeight = Math.max(0, baseIceHeight + visualDelta);
  
  const groundY = 150;
  const iceY = groundY - currentIceHeight;

  return (
    <div className="w-full h-full bg-gradient-to-b from-sky-50 to-white rounded-xl overflow-hidden relative border border-slate-100">
      
      {/* Sky/Background cues */}
      <div className="absolute top-4 left-4">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Visual Model</div>
        <div className="text-slate-500 text-sm">Cross-section (Not to scale)</div>
      </div>

      <svg className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <pattern id="rockPattern" patternUnits="userSpaceOnUse" width="20" height="20">
             <path d="M0,20 L20,0 M-5,5 L5,-5 M15,25 L25,15" stroke="#94a3b8" strokeWidth="1" />
          </pattern>
          <linearGradient id="iceGradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>

        {/* Ground (Bedrock) */}
        <rect x="0" y={groundY} width="100%" height="200" fill="url(#rockPattern)" />
        <line x1="0" y1={groundY} x2="100%" y2={groundY} stroke="#64748b" strokeWidth="2" />

        {/* Ice Sheet */}
        <rect 
          x="10%" 
          y={iceY} 
          width="80%" 
          height={currentIceHeight} 
          fill="url(#iceGradient)" 
          stroke="#7dd3fc"
          strokeWidth="2"
          className="transition-all duration-500 ease-out"
        />

        {/* Top Surface Line */}
        <line 
          x1="10%" 
          y1={iceY} 
          x2="90%" 
          y2={iceY} 
          stroke="#0ea5e9" 
          strokeWidth="3" 
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
        
        {/* Height Indicators */}
        <g className="transition-all duration-500 ease-out" transform={`translate(0, ${iceY})`}>
             <text x="92%" y="5" className="text-xs fill-slate-500 font-mono">
                {heightChange > 0 ? '+' : ''}{heightChange.toFixed(1)}m
             </text>
        </g>
        
        {/* Gravity Vector Arrow */}
        <g transform={`translate(150, ${iceY - 30})`}>
             <line x1="0" y1="0" x2="0" y2="20" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowhead)" />
             <text x="5" y="10" className="text-xs fill-red-500 font-bold">g</text>
        </g>
        
         <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
            </marker>
        </defs>

      </svg>
      
      {/* Label for Ice */}
      <div 
        className="absolute w-full text-center pointer-events-none transition-all duration-500"
        style={{ top: `${iceY + currentIceHeight / 2 - 10}px` }}
      >
        <span className="bg-white/50 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-slate-600">
          Glacier Ice
        </span>
      </div>
    </div>
  );
};