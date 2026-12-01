import {
  ShieldAlert, TrendingDown, CheckCircle2, Clock,
} from 'lucide-react';
import Card from '../Layout/Card';
import Badge from '../UI/Badge';
import GraficoRiesgo from './GraficoRiesgo';
import GraficoRiesgoEvitado from './GraficoRiesgoEvitado';
import GraficoEstados from './GraficoEstados';
import GraficoPrioridad from './GraficoPrioridad';
import BotonReporte from './BotonReporte';

function Kpi({ label, value, delta, icon: Icon, tone = 'brand' }) {
  const tones = {
    brand: 'text-brand-600 bg-brand-500/10',
    green: 'text-emerald-600 bg-emerald-500/10',
    red: 'text-red-600 bg-red-500/10',
    amber: 'text-amber-600 bg-amber-500/10',
  };
  return (
    <div className="surface border border-default rounded-xl shadow-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-primary mt-2 font-mono">{value}</p>
          {delta && <p className="text-xs text-muted mt-1">{delta}</p>}
        </div>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${tones[tone]}`}>
          <Icon size={18} />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard({ solicitudes }) {
  const total = solicitudes.length;
  const criticas = solicitudes.filter((s) => s.prioridad?.nivel === 'CRITICA').length;
  const rechazadas = solicitudes.filter((s) => s.estado === 'Rechazada');
  const aprobadas = solicitudes.filter((s) => s.estado === 'Aprobada').length;
  const montoEvitado = rechazadas.reduce((a, s) => a + s.monto, 0);
  const tasaAprobacion = total ? Math.round((aprobadas / total) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-primary tracking-tight">
            Dashboard de Riesgo
          </h2>
          <p className="text-sm text-muted">
            Resumen operativo y exposición al riesgo evitada
          </p>
        </div>
        <BotonReporte solicitudes={solicitudes} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Kpi label="Solicitudes" value={total} icon={Clock} tone="brand" delta="Sesión actual" />
        <Kpi label="Casos críticos" value={criticas} icon={ShieldAlert} tone="red" delta="Requieren revisión" />
        <Kpi label="Tasa de aprobación" value={`${tasaAprobacion}%`} icon={CheckCircle2} tone="green" delta={`${aprobadas} aprobadas`} />
        <Kpi label="Riesgo evitado" value={`S/ ${(montoEvitado / 1000).toFixed(1)}k`} icon={TrendingDown} tone="amber" delta={`${rechazadas.length} rechazadas`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <Card title="Distribución de riesgo" subtitle="Perfil de las solicitudes evaluadas">
    <div id="chart-riesgo"><GraficoRiesgo solicitudes={solicitudes} /></div>
  </Card>
  <Card title="Exposición evitada por nivel" subtitle="Monto rechazado según riesgo">
    <div id="chart-evitar"><GraficoRiesgoEvitado solicitudes={solicitudes} /></div>
  </Card>
  <Card title="Estados de la cartera" subtitle="Solicitudes por estado actual">
    <div id="chart-estados"><GraficoEstados solicitudes={solicitudes} /></div>
  </Card>
  <Card title="Prioridad de atención" subtitle="Casos según prioridad asignada">
    <div id="chart-prioridad"><GraficoPrioridad solicitudes={solicitudes} /></div>
  </Card>
</div>
    </div>
  );
}