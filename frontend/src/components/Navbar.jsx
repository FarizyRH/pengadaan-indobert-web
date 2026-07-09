import React from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, LayoutDashboard, Info } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 glass-card mx-4 mt-4 mb-8 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-navy-800 p-2 rounded-xl text-white">
          <Activity size={24} />
        </div>
        <div>
          <h1 className="font-bold text-navy-900 leading-tight">IndoBERT Pengadaan</h1>
          <p className="text-xs text-slate-500 font-medium">Sistem Klasifikasi Risiko</p>
        </div>
      </div>
      
      <div className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1 rounded-xl">
        <NavItem to="/" icon={<LayoutDashboard size={18} />} label="Dashboard" />
        <NavItem to="/predict" icon={<Activity size={18} />} label="Prediksi" />
        <NavItem to="/about" icon={<Info size={18} />} label="Tentang" />
      </div>
    </nav>
  );
};

const NavItem = ({ to, icon, label }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
          isActive 
            ? 'bg-white text-navy-800 shadow-sm' 
            : 'text-slate-500 hover:text-navy-700 hover:bg-slate-200/50'
        }`
      }
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
};

export default Navbar;
