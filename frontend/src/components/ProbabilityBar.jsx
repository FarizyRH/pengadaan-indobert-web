import React from 'react';

const ProbabilityBar = ({ label, probability, colorClass }) => {
  const percentage = (probability * 100).toFixed(1);
  
  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1 text-sm">
        <span className="font-medium text-slate-700 capitalize">{label}</span>
        <span className="text-slate-500 font-mono">{percentage}%</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
        <div 
          className={`h-2.5 rounded-full ${colorClass} transition-all duration-1000 ease-out`} 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProbabilityBar;
