import { Inbox, AlertTriangle, TrendingDown, User, Eye, Plus } from 'lucide-react';
import Card from '../Layout/Card';
import Badge from '../UI/Badge';

const prioridadVariant = {
  URGENTE: 'critical',
  PRIORITARIA: 'high',
  NORMAL: 'medium',
  ESTANDAR: 'low',
};

export default function BandejaSolicitudes({ solicitudes, onRevisar, onNuevaPresencial }) {
  const pendientes = solicitudes.filter((s) => s.estado === 'En evaluación');
  const urgentes = pendientes.filter((s) => s.prioridad?.nivel === 'URGENTE').length;
  const montoPendiente = pendientes.reduce((a, s) => a + s.monto, 0);

  // Mini resumen IA de la bandeja
  const resumenIA = pendientes.length === 0
    ? 'No hay solicitudes pendientes. La bandeja está al día.'
    : `Hay ${pendientes.length} solicitudes pendientes. ${urgentes > 0
        ? `${urgentes} requieren revisión urgente por señales de riesgo.`
        : 'Ninguna es urgente por ahora.'
      } El monto total en evaluación es S/ ${montoPendiente.toLocaleString()}.`;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-primary tracking-tight">Bandeja de solicitudes</h2>
          <p className="text-sm text-muted">Solicitudes enviadas por los socios, priorizadas por IA</p>
        </div>
        <button
          onClick={onNuevaPresencial}
          className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition"
        >
          <Plus size={16} /> Nueva evaluación presencial
        </button>
      </div>

      {/* Resumen IA */}
      <Card>
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
            <Inbox size={18} />
          </div>
          <div>
            <p className="text-xs font-semibold text-secondary uppercase tracking-wider">
              Resumen IA de la bandeja
            </p>
            <p className="text-sm text-primary mt-1">{resumenIA}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="surface-muted rounded-lg p-3">
            <p className="text-[10px] uppercase text-muted tracking-wider">Pendientes</p>
            <p className="text-xl font-bold text-primary font-mono">{pendientes.length}</p>
          </div>
          <div className="surface-muted rounded-lg p-3">
            <p className="text-[10px] uppercase text-muted tracking-wider">Urgentes</p>
            <p className="text-xl font-bold text-red-600 dark:text-red-400 font-mono">{urgentes}</p>
          </div>
          <div className="surface-muted rounded-lg p-3">
            <p className="text-[10px] uppercase text-muted tracking-wider">Monto en evaluación</p>
            <p className="text-xl font-bold text-primary font-mono">S/ {(montoPendiente / 1000).toFixed(1)}k</p>
          </div>
        </div>
      </Card>

      {/* Lista */}
      {pendientes.length === 0 ? (
        <Card>
          <div className="flex flex-col items-center justify-center text-center py-12">
            <div className="w-14 h-14 rounded-xl surface-muted flex items-center justify-center mb-4 text-muted">
              <Inbox size={24} />
            </div>
            <p className="text-muted text-sm max-w-xs">
              No hay solicitudes pendientes. Cuando un socio envíe una, aparecerá aquí.
            </p>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {pendientes.map((s) => (
            <Card key={s.id} className="!p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs text-muted">{s.id}</span>
                    <span className="text-sm font-semibold text-primary">{s.nombre}</span>
                    <Badge variant={prioridadVariant[s.prioridad?.nivel] || 'neutral'}>
                      {s.prioridad?.nivel}
                    </Badge>
                    <Badge variant={
                      s.riesgo === 'ALTO' ? 'critical'
                      : s.riesgo === 'MEDIO' ? 'medium' : 'low'
                    }>
                      Riesgo {s.riesgo}
                    </Badge>
                    {s.discrepanciaPrioridad && (
                      <Badge variant="high">Discrepancia</Badge>
                    )}
                  </div>
                  <p className="text-sm text-secondary mt-1.5 line-clamp-2">
                    {s.recomendacion === 'RECHAZAR'
                      ? `El sistema sugiere rechazar. ${s.factoresRiesgo.slice(0, 2).join(' · ')}`
                      : s.recomendacion === 'REVISAR'
                      ? `Requiere revisión manual. ${s.factoresRiesgo.slice(0, 1).join(' · ')}`
                      : `Perfil favorable. ${s.factoresFavor.slice(0, 2).join(' · ')}`}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-muted">
                    <span className="font-mono">S/ {s.monto.toLocaleString()}</span>
                    <span>{s.plazoMeses} meses</span>
                    <span>{s.destino}</span>
                    <span>{new Date(s.fecha).toLocaleDateString()}</span>
                  </div>
                </div>
                <button
                  onClick={() => onRevisar(s.id)}
                  className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-medium px-3 py-2 rounded-lg transition shrink-0"
                >
                  <Eye size={14} /> Revisar
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}