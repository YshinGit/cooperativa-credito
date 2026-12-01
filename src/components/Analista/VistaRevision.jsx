import { ArrowLeft, CheckCircle2, XCircle, Handshake } from 'lucide-react';
import PanelResultado from './PanelResultado';
import BotonesEstado from './BotonesEstado';
import Badge from '../UI/Badge';

export default function VistaRevision({ solicitud, onVolver, onCambiarEstado, onAgendarCita }) {
  if (!solicitud) {
    return (
      <div className="text-center py-12 text-muted text-sm">
        Solicitud no encontrada. <button onClick={onVolver} className="text-brand-600 hover:underline">Volver a la bandeja</button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={onVolver}
        className="flex items-center gap-2 text-sm text-secondary hover:text-primary transition"
      >
        <ArrowLeft size={16} /> Volver a la bandeja
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resumen de la solicitud */}
        <div className="space-y-4">
          <div className="surface border border-default rounded-xl p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-muted font-mono">{solicitud.id}</p>
                <h3 className="text-lg font-bold text-primary">{solicitud.nombre}</h3>
                <p className="text-xs text-muted">{solicitud.codigoSocio} · DNI {solicitud.dni}</p>
              </div>
              <Badge variant={
                solicitud.estado === 'Aprobada' ? 'low'
                : solicitud.estado === 'Rechazada' ? 'critical' : 'medium'
              }>
                {solicitud.estado}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="surface-muted rounded-lg p-3">
                <p className="text-[10px] uppercase text-muted tracking-wider">Monto</p>
                <p className="font-semibold text-primary font-mono">S/ {solicitud.monto.toLocaleString()}</p>
              </div>
              <div className="surface-muted rounded-lg p-3">
                <p className="text-[10px] uppercase text-muted tracking-wider">Plazo</p>
                <p className="font-semibold text-primary">{solicitud.plazoMeses} meses</p>
              </div>
              <div className="surface-muted rounded-lg p-3">
                <p className="text-[10px] uppercase text-muted tracking-wider">Ingresos</p>
                <p className="font-semibold text-primary font-mono">S/ {solicitud.ingresos.toLocaleString()}</p>
              </div>
              <div className="surface-muted rounded-lg p-3">
                <p className="text-[10px] uppercase text-muted tracking-wider">Cuota/ingreso</p>
                <p className="font-semibold text-primary font-mono">{Math.round(solicitud.cuotaIngreso * 100)}%</p>
              </div>
              <div className="surface-muted rounded-lg p-3 col-span-2">
                <p className="text-[10px] uppercase text-muted tracking-wider">Destino</p>
                <p className="font-semibold text-primary">{solicitud.destino}</p>
              </div>
            </div>
            <p className="text-[10px] text-muted mt-3">
              Enviada el {new Date(solicitud.fecha).toLocaleString()} · Origen: {solicitud.origen === 'socio' ? 'Portal del socio' : 'Presencial'}
            </p>
          </div>
        </div>

        {/* Análisis */}
        <PanelResultado
          resultado={solicitud}
          solicitud={solicitud}
          onAgendarCita={onAgendarCita}
        />
      </div>

      <BotonesEstado
        solicitud={solicitud}
        onCambiar={(estado) => onCambiarEstado(solicitud.id, estado)}
      />
    </div>
  );
}