import { ShieldCheck, ShieldAlert, ShieldX } from 'lucide-react';

const map = {
  BAJO: { icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-500/10', label: 'Riesgo Bajo' },
  MEDIO: { icon: ShieldAlert, color: 'text-amber-600', bg: 'bg-amber-500/10', label: 'Riesgo Medio' },
  ALTO: { icon: ShieldX, color: 'text-red-600', bg: 'bg-red-500/10', label: 'Riesgo Alto' },
};

export default function SemaforoRiesgo({ riesgo, compact = false }) {
  const c = map[riesgo] || map.MEDIO;
  const Icon = c.icon;
  if (compact) {
    return (
      <div className="flex items-center justify-center gap-1.5">
        <Icon size={14} className={c.color} />
        <span className={`text-xs font-semibold ${c.color}`}>{riesgo}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-3">
      <div className={`w-8 h-8 rounded-lg ${c.bg} flex items-center justify-center`}>
        <Icon size={16} className={c.color} />
      </div>
      <span className={`font-semibold text-sm ${c.color}`}>{c.label}</span>
    </div>
  );
}