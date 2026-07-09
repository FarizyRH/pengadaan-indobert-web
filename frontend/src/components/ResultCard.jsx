import React from 'react';
import ProbabilityBar from './ProbabilityBar';
import { AlertTriangle, CheckCircle, AlertOctagon, HelpCircle } from 'lucide-react';

const ResultCard = ({ result }) => {
  if (!result) return null;

  const { predicted_label, risk_level, confidence, probabilities, interpretation } = result;

  const config = {
    low: { color: 'bg-emerald-500', text: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200', icon: <CheckCircle size={24} className="text-emerald-500" /> },
    med: { color: 'bg-amber-500', text: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', icon: <AlertTriangle size={24} className="text-amber-500" /> },
    high: { color: 'bg-rose-500', text: 'text-rose-700', bg: 'bg-rose-50 border-rose-200', icon: <AlertOctagon size={24} className="text-rose-500" /> },
    absurd: { color: 'bg-purple-600', text: 'text-purple-800', bg: 'bg-purple-50 border-purple-200', icon: <HelpCircle size={24} className="text-purple-600" /> },
  };

  const currentConfig = config[predicted_label] || config.low;

  return (
    <div className="glass-card overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className={`p-6 border-b ${currentConfig.bg}`}>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white rounded-full shadow-sm">
            {currentConfig.icon}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Hasil Prediksi</p>
            <h2 className={`text-2xl font-bold capitalize ${currentConfig.text}`}>{risk_level}</h2>
          </div>
          <div className="ml-auto text-right">
            <p className="text-sm font-medium text-slate-500 mb-1">Confidence Score</p>
            <p className="text-xl font-bold text-navy-900 font-mono">{(confidence * 100).toFixed(1)}%</p>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="font-semibold text-navy-900 mb-4">Probabilitas per Kelas</h3>
        <div className="space-y-4">
          <ProbabilityBar label="Low (Risiko Rendah)" probability={probabilities.low} colorClass={config.low.color} />
          <ProbabilityBar label="Med (Risiko Sedang)" probability={probabilities.med} colorClass={config.med.color} />
          <ProbabilityBar label="High (Risiko Tinggi)" probability={probabilities.high} colorClass={config.high.color} />
          <ProbabilityBar label="Absurd (Sangat Tidak Wajar)" probability={probabilities.absurd} colorClass={config.absurd.color} />
        </div>
        
        <div className="mt-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <h4 className="font-semibold text-navy-900 mb-2">Interpretasi</h4>
          <p className="text-slate-600 text-sm leading-relaxed">{interpretation}</p>
        </div>
        
        <div className="mt-4 bg-amber-50 text-amber-800 text-xs p-3 rounded-lg flex items-start gap-2 border border-amber-200">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" />
          <p><strong>Catatan:</strong> Hasil prediksi merupakan indikator awal berbasis model NLP dan bukan keputusan audit final.</p>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
