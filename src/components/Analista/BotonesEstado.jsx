import toast from 'react-hot-toast';
import Card from '../Layout/Card';
import Badge from '../UI/Badge';

const estadoBadge = {
  'En evaluación': 'medium',
  'Aprobada': 'low',
  'Rechazada': 'critical',
};

export default function BotonesEstado({ solicitud, onCambiar }) {
  const cambiar = (estado) => {
    onCambiar(estado);
    toast.success(`Socio notificado: solicitud ${estado.toLowerCase()}`);
  };

  return (
    <Card title={`Gestión de la solicitud ${solicitud.id}`}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-muted">Estado actual:</span>
        <Badge variant={estadoBadge[solicitud.estado] || 'neutral'}>
          {solicitud.estado}
        </Badge>
        <div className="flex-1" />
        <button
          onClick={() => cambiar('En evaluación')}
          className="px-4 py-2 rounded-lg surface-muted hover:surface border border-default text-sm font-medium text-secondary transition"
        >
          En evaluación
        </button>
        <button
          onClick={() => cambiar('Aprobada')}
          className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition"
        >
          Aprobar
        </button>
        <button
          onClick={() => cambiar('Rechazada')}
          className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition"
        >
          Rechazar
        </button>
        <button
  onClick={() => cambiar('Cita agendada')}
  className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium transition"
>
  Cita agendada
</button>
      </div>
    </Card>
  );
}