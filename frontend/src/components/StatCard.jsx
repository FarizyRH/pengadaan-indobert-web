import React from 'react';

const StatCard = ({ title, value, icon, colorClass, subtitle }) => {
  return (
    <div className="glass-card p-6 flex flex-col relative overflow-hidden group">
      <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10 transition-transform duration-500 group-hover:scale-150 ${colorClass}`}></div>
      
      <div className="flex justify-between items-start z-10">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-navy-900">{value}</h3>
          {subtitle && <p className="text-xs text-slate-400 mt-2">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-xl bg-white shadow-sm ${colorClass.replace('bg-', 'text-')}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
