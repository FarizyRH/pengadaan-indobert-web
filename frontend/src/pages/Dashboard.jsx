import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Database, AlertTriangle, CheckCircle, HelpCircle, AlertOctagon, Loader2 } from 'lucide-react';
import StatCard from '../components/StatCard';

const COLORS = {
  low: '#10b981', // emerald-500
  med: '#f59e0b', // amber-500
  high: '#f43f5e', // rose-500
  absurd: '#9333ea', // purple-600
};

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('low');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
        const response = await fetch(`${API_URL}/dashboard`, {
          headers: {
            'ngrok-skip-browser-warning': 'true',
          }
        });
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard data');
        }
        const data = await response.json();
        setDashboardData(data);
      } catch (err) {
        console.error(err);
        setError("Gagal terhubung ke backend. Pastikan server FastAPI berjalan di port 8000.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formatNumber = (num) => new Intl.NumberFormat('id-ID').format(num);
  const formatRupiah = (num) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-navy-800">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="font-medium">Memuat data dari server...</p>
      </div>
    );
  }

  if (error || !dashboardData) {
    return (
      <div className="max-w-7xl mx-auto px-4 pb-12">
        <div className="bg-rose-50 text-rose-700 border border-rose-200 p-6 rounded-xl flex items-start gap-4 mt-8">
          <AlertOctagon size={24} className="shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-lg mb-1">Terjadi Kesalahan</h3>
            <p>{error || "Data dashboard tidak tersedia."}</p>
          </div>
        </div>
      </div>
    );
  }

  const { total_data, label_distribution, jenis_pengadaan_distribution, metode_distribution, pagu_summary, sample_data } = dashboardData;

  const pieData = [
    { name: 'Low', value: label_distribution.low, color: COLORS.low },
    { name: 'Med', value: label_distribution.med, color: COLORS.med },
    { name: 'High', value: label_distribution.high, color: COLORS.high },
    { name: 'Absurd', value: label_distribution.absurd, color: COLORS.absurd },
  ];

  const jenisData = Object.entries(jenis_pengadaan_distribution).map(([name, value]) => ({ name, value }));
  const metodeData = Object.entries(metode_distribution).map(([name, value]) => ({ name, value }));

  return (
    <div className="max-w-7xl mx-auto px-4 pb-12 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-navy-900">Dashboard Statistik</h2>
        <p className="text-slate-500 mt-2">Ringkasan dataset pengadaan pemerintah yang digunakan untuk melatih model IndoBERT.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <StatCard 
          title="Total Data Bersih" 
          value={formatNumber(total_data)} 
          icon={<Database size={24} />} 
          colorClass="bg-blue-500" 
        />
        <StatCard 
          title="Label Low" 
          value={formatNumber(label_distribution.low)} 
          icon={<CheckCircle size={24} />} 
          colorClass="bg-emerald-500" 
        />
        <StatCard 
          title="Label Med" 
          value={formatNumber(label_distribution.med)} 
          icon={<AlertTriangle size={24} />} 
          colorClass="bg-amber-500" 
        />
        <StatCard 
          title="Label High" 
          value={formatNumber(label_distribution.high)} 
          icon={<AlertOctagon size={24} />} 
          colorClass="bg-rose-500" 
        />
        <StatCard 
          title="Label Absurd" 
          value={formatNumber(label_distribution.absurd)} 
          icon={<HelpCircle size={24} />} 
          colorClass="bg-purple-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Distribusi Label */}
        <div className="glass-card p-6 lg:col-span-1 flex flex-col h-[400px]">
          <h3 className="font-semibold text-navy-900 mb-6">Distribusi Label</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatNumber(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribusi Jenis Pengadaan */}
        <div className="glass-card p-6 lg:col-span-2 flex flex-col h-[400px]">
          <h3 className="font-semibold text-navy-900 mb-6">Top 10 Jenis Pengadaan</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={jenisData} margin={{ top: 5, right: 30, left: 20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(value) => value >= 1000 ? `${(value/1000).toFixed(0)}k` : value} />
                <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={(value) => formatNumber(value)} />
                <Bar dataKey="value" fill="#486581" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 lg:col-span-2 flex flex-col h-[400px]">
          <h3 className="font-semibold text-navy-900 mb-6">Top 10 Metode Pengadaan</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metodeData} margin={{ top: 5, right: 30, left: 20, bottom: 80 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(value) => value >= 1000 ? `${(value/1000).toFixed(0)}k` : value} />
                <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={(value) => formatNumber(value)} />
                <Bar dataKey="value" fill="#627d98" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 lg:col-span-1">
          <h3 className="font-semibold text-navy-900 mb-6">Ringkasan Pagu</h3>
          <div className="space-y-6">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-sm font-medium text-slate-500 mb-1">Rata-rata Pagu</p>
              <p className="text-xl font-bold text-navy-900">{formatRupiah(pagu_summary.mean)}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-sm font-medium text-slate-500 mb-1">Median Pagu</p>
              <p className="text-xl font-bold text-navy-900">{formatRupiah(pagu_summary.median)}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-sm font-medium text-slate-500 mb-1">Pagu Maksimum</p>
              <p className="text-xl font-bold text-navy-900">{formatRupiah(pagu_summary.max)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <h3 className="font-semibold text-navy-900 mb-4 md:mb-0">Contoh Data Pengadaan</h3>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {['low', 'med', 'high', 'absurd'].map(label => (
              <button
                key={label}
                onClick={() => setActiveTab(label)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === label 
                    ? 'bg-white text-navy-800 shadow-sm' 
                    : 'text-slate-500 hover:text-navy-700'
                }`}
              >
                {label.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3">Nama Paket</th>
                <th className="px-6 py-3">Lembaga</th>
                <th className="px-6 py-3">Metode</th>
                <th className="px-6 py-3 text-right">Pagu</th>
                <th className="px-6 py-3 text-center">Label</th>
              </tr>
            </thead>
            <tbody>
              {sample_data.filter(row => row.label === activeTab).map((row, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-navy-900 line-clamp-2" title={row.paket}>{row.paket || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{row.lembaga || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{row.metode || '-'}</td>
                  <td className="px-6 py-4 text-right whitespace-nowrap font-mono">{formatRupiah(row.pagu || 0)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      row.label === 'low' ? 'bg-emerald-100 text-emerald-700' :
                      row.label === 'med' ? 'bg-amber-100 text-amber-700' :
                      row.label === 'high' ? 'bg-rose-100 text-rose-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {row.label.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
