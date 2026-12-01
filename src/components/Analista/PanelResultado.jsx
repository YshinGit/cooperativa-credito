import { Check, X, ArrowRight, AlertTriangle, Handshake, Calendar } from 'lucide-react';
import Card from '../Layout/Card';
import SemaforoRiesgo from './SemaforoRiesgo';
import ReglasAplicadas from './ReglasAplicadas';
import Badge from '../UI/Badge';

export default function PanelResultado({ resultado, solicitud, onAgendarCita }) {
  if (!resultado) {
    return (
      <Card title="Análisis de la Solicitud" subtitle="Resultado del modelo y reglas">
        <div className="h-full flex flex-col items-center justify-center text-center py-16">
          <div className="w-14 h-14 rounded-xl surface-muted flex items-center justify-center mb-4 text-muted">
            <ArrowRight size={24} />
          </div>
          <p className="text-secondary text-sm max-w-xs">
            Completa los datos y presiona{' '}
            <b className="text-primary">Evaluar Solicitud</b> para ver el análisis del sistema.
          </p>
        </div>
      </Card>
    );
  }

  const prob = Math.round(resultado.probabilidad * 100);
  const score = Math.round(resultado.score ?? prob);

  const recomendacionVariant =
    resultado.recomendacion === 'APROBAR' ? 'low'
    : resultado.recomendacion === 'RECHAZAR' ? 'critical'
    : 'medium';

  return (
    <Card
      title="Análisis de la Solicitud"
      subtitle={solicitud ? `${solicitud.nombre} · ${solicitud.codigoSocio}` : undefined}
    >
      <div className="space-y-5">
        {/* Recomendación */}
        <div className="surface-muted rounded-xl border border-default p-5 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
            Recomendación del sistema
          </p>
          <div className="mt-2 flex items-center justify-center">
            <Badge variant={recomendacionVariant}>{resultado.recomendacion}</Badge>
          </div>
          <p className="text-xs mt-2 text-muted font-mono">
            Score {score}/100 · Percentil {resultado.percentil}
          </p>
        </div>

        {/* Discrepancia de prioridad */}
        {resultado.discrepanciaPrioridad && (
          <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-3 flex items-start gap-2">
            <AlertTriangle size={16} className="text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                Discrepancia de prioridad
              </p>
              <p className="text-xs text-amber-700/80 dark:text-amber-300/80 mt-0.5">
                {resultado.mensajeDiscrepancia}
              </p>
            </div>
          </div>
        )}

        {/* Prioridad declarada vs calculada */}
        <div className="surface-muted rounded-xl p-4 space-y-2">
          <p className="text-[10px] font-semibold text-secondary uppercase tracking-wider">
            Prioridad: declarada vs calculada
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-secondary">Declarada por el socio</span>
            <Badge variant="neutral">{resultado.prioridadDeclarada}</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-secondary">Calculada por el sistema</span>
            <Badge
              variant={
                resultado.prioridad.nivel === 'URGENTE' ? 'critical'
                : resultado.prioridad.nivel === 'PRIORITARIA' ? 'high'
                : resultado.prioridad.nivel === 'NORMAL' ? 'medium'
                : 'low'
              }
            >
              {resultado.prioridad.nivel}
            </Badge>
          </div>
        </div>

        {/* Factores */}
        <div className="grid grid-cols-1 gap-3">
          <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-xl p-4">
            <p className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">
              Factores a favor
            </p>
            <ul className="space-y-1.5 text-sm text-secondary">
              {resultado.factoresFavor.length === 0 && <li className="text-muted">Ninguno relevante</li>}
              {resultado.factoresFavor.map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check size={14} className="text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-red-500/5 border border-red-500/15 rounded-xl p-4">
            <p className="text-[10px] font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider mb-2">
              Factores de riesgo
            </p>
            <ul className="space-y-1.5 text-sm text-secondary">
              {resultado.factoresRiesgo.length === 0 && <li className="text-muted">Ninguno relevante</li>}
              {resultado.factoresRiesgo.map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <X size={14} className="text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Métricas secundarias */}
        <div className="grid grid-cols-3 gap-3">
          <div className="surface-muted rounded-xl p-3 text-center">
            <p className="text-[10px] uppercase text-muted tracking-wide">Probabilidad</p>
            <p className="text-lg font-bold text-brand-600 dark:text-brand-400 font-mono">{prob}%</p>
          </div>
          <div className="surface-muted rounded-xl p-3 text-center">
            <p className="text-[10px] uppercase text-muted tracking-wide mb-1">Riesgo</p>
            <SemaforoRiesgo riesgo={resultado.riesgo} compact />
          </div>
          <div className="surface-muted rounded-xl p-3 text-center">
            <p className="text-[10px] uppercase text-muted tracking-wide mb-1">Prioridad</p>
            <Badge
              variant={
                resultado.prioridad.nivel === 'URGENTE' ? 'critical'
                : resultado.prioridad.nivel === 'PRIORITARIA' ? 'high'
                : resultado.prioridad.nivel === 'NORMAL' ? 'medium'
                : 'low'
              }
            >
              {resultado.prioridad.nivel}
            </Badge>
          </div>
        </div>

        {/* Contraoferta */}
        {resultado.contraoferta && (
          <div className="bg-brand-500/5 border border-brand-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Handshake size={16} className="text-brand-600 dark:text-brand-400" />
              <p className="text-xs font-semibold text-brand-700 dark:text-brand-300 uppercase tracking-wider">
                {resultado.contraoferta.titulo}
              </p>
            </div>
            <p className="text-xs text-secondary mb-2">
              {resultado.contraoferta.descripcion}
            </p>
            <ul className="space-y-1 text-xs text-secondary">
              {resultado.contraoferta.acciones.map((a, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-brand-500 mt-0.5">•</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            {onAgendarCita && (
              <button
                onClick={() => onAgendarCita(resultado)}
                className="mt-3 flex items-center gap-2 text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline"
              >
                <Calendar size={14} /> Agendar cita presencial para negociar
              </button>
            )}
          </div>
        )}

        {/* Tiempo y sugerencia */}
        <div className="surface-muted rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase text-muted tracking-wide">Tiempo estimado</p>
            <p className="font-semibold text-primary">{resultado.tiempoEstimado}</p>
          </div>
          {resultado.sugerencia && (
            <div className="text-right max-w-[55%]">
              <p className="text-[10px] uppercase text-muted tracking-wide">Sugerencia</p>
              <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
                {resultado.sugerencia}
              </p>
            </div>
          )}
        </div>

        <ReglasAplicadas resultado={resultado} />
      </div>
    </Card>
  );
}