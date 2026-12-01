import Card from '../Layout/Card';
import Badge from '../UI/Badge';

const prioridadVariant = {
  CRITICA: 'critical',
  ALTA: 'high',
  MEDIA: 'medium',
  BAJA: 'low',
};

const estadoVariant = {
  'En evaluación': 'medium',
  'Aprobada': 'low',
  'Rechazada': 'critical',
};

export default function TablaSolicitudes({ solicitudes, onCambiarEstado }) {
  return (
    <Card title="Solicitudes evaluadas" subtitle="Historial de la sesión actual">
      {solicitudes.length === 0 ? (
        <p className="text-sm text-muted">Aún no hay solicitudes. Evalúa una para verla aquí.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted border-b border-default">
                <th className="py-2 font-medium text-xs uppercase tracking-wide">ID</th>
                <th className="font-medium text-xs uppercase tracking-wide">Socio</th>
                <th className="font-medium text-xs uppercase tracking-wide">Monto</th>
                <th className="font-medium text-xs uppercase tracking-wide">Riesgo</th>
                <th className="font-medium text-xs uppercase tracking-wide">Prioridad</th>
                <th className="font-medium text-xs uppercase tracking-wide">Prob.</th>
                <th className="font-medium text-xs uppercase tracking-wide">Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map((s) => (
                <tr key={s.id} className="border-b border-default">
                  <td className="py-3 font-mono text-xs text-primary">{s.id}</td>
                  <td className="text-primary">{s.nombre || '—'}</td>
                  <td className="font-mono text-primary">S/ {s.monto.toLocaleString()}</td>
                  <td className="text-secondary">{s.riesgo}</td>
                  <td>
                    <Badge variant={prioridadVariant[s.prioridad.nivel]}>
                      {s.prioridad.nivel}
                    </Badge>
                  </td>
                  <td className="font-mono text-primary">{Math.round(s.probabilidad * 100)}%</td>
                  <td>
                    <Badge variant={estadoVariant[s.estado] || 'neutral'}>
                      {s.estado}
                    </Badge>
                  </td>
                  <td className="space-x-2">
                    <button
                      onClick={() => onCambiarEstado(s.id, 'Aprobada')}
                      className="text-emerald-600 dark:text-emerald-400 text-xs font-medium hover:underline"
                    >
                      Aprobar
                    </button>
                    <button
                      onClick={() => onCambiarEstado(s.id, 'Rechazada')}
                      className="text-red-600 dark:text-red-400 text-xs font-medium hover:underline"
                    >
                      Rechazar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}