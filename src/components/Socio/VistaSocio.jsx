import { useState, useEffect } from 'react';
import {
  FileText, Bell, CheckCircle2, XCircle, ChevronLeft,
  Moon, Sun, Handshake, Calendar, Clock, RefreshCw,
} from 'lucide-react';
import { useSolicitudes } from '../../hooks/useSolicitudes';
import Card from '../Layout/Card';
import Badge from '../UI/Badge';
import { useTheme } from '../../hooks/useTheme';

const pasos = ['Enviada', 'En evaluación', 'Resuelta'];
const pasoActivo = { 'Enviada': 0, 'En evaluación': 1, 'Aprobada': 2, 'Rechazada': 2 };
const badgeEstado = { 'En evaluación': 'medium', 'Aprobada': 'low', 'Rechazada': 'critical' };

const inputClass =
  'w-full surface border border-default rounded-lg px-3 py-2.5 text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition';
const labelClass = 'text-xs font-medium text-secondary mb-1 block';

export default function VistaSocio({ onSalir }) {
  const { theme, toggle } = useTheme();
  const { solicitudes, evaluar, cambiarEstado } = useSolicitudes();
  const [datos, setDatos] = useState({
    nombre: 'María Quispe Huamán',
    dni: '45872311',
    codigoSocio: 'SOC-2024-0187',
    ingresos: 2500,
    monto: 15000,
    antiguedad: 3,
    historial: 1,
    cuotaIngreso: 0.45,
    destino: 'Capital de trabajo',
    plazoMeses: 24,
    prioridadDeclarada: 'Normal',
  });
  const [miSolicitudId, setMiSolicitudId] = useState(null);
  const [citaAgendada, setCitaAgendada] = useState(false);

  // La solicitud del socio, derivada del estado compartido (tiempo real)
  const miSolicitud = solicitudes.find((s) => s.id === miSolicitudId) || null;

  const set = (k) => (v) => setDatos((d) => ({ ...d, [k]: v }));

  const enviar = () => {
    const nueva = evaluar(datos, 'socio');
    setMiSolicitudId(nueva.id);
    setCitaAgendada(false);
  };

  const reiniciar = () => {
    setMiSolicitudId(null);
    setCitaAgendada(false);
  };

  const agendarCita = () => {
    setCitaAgendada(true);
    if (miSolicitud) cambiarEstado(miSolicitud.id, 'Cita agendada');
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-app)' }}>
      <header className="surface border-b border-default px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onSalir} className="w-8 h-8 rounded-lg surface-muted flex items-center justify-center text-secondary hover:text-primary transition">
            <ChevronLeft size={16} />
          </button>
          <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center font-bold text-sm">C</div>
          <div>
            <p className="font-semibold text-sm text-primary">Cooperativa Andina</p>
            <p className="text-[10px] text-muted uppercase tracking-wider">Portal del Socio</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:flex items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            En vivo
          </span>
          <button onClick={toggle} className="w-9 h-9 rounded-lg border border-default surface-muted flex items-center justify-center text-secondary hover:text-primary transition">
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button onClick={onSalir} className="text-sm text-muted hover:text-primary transition">Salir</button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-primary tracking-tight">
            Hola, {datos.nombre.split(' ')[0]}
          </h1>
          <p className="text-sm text-muted">Solicita tu crédito y sigue el estado en tiempo real.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Formulario */}
          <Card title="Datos de mi solicitud" subtitle="Verifica tu información y el monto requerido">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className={labelClass}>Nombre completo</label>
                  <input value={datos.nombre} onChange={(e) => set('nombre')(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>DNI</label>
                  <input value={datos.dni} onChange={(e) => set('dni')(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Código de socio</label>
                  <input value={datos.codigoSocio} onChange={(e) => set('codigoSocio')(e.target.value)} className={inputClass} />
                </div>
              </div>

              <hr className="border-default" />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Ingresos mensuales (S/)</label>
                  <input type="number" value={datos.ingresos} onChange={(e) => set('ingresos')(+e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Monto solicitado (S/)</label>
                  <input type="number" value={datos.monto} onChange={(e) => set('monto')(+e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Antigüedad (meses)</label>
                  <input type="number" value={datos.antiguedad} onChange={(e) => set('antiguedad')(+e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Plazo (meses)</label>
                  <input type="number" value={datos.plazoMeses} onChange={(e) => set('plazoMeses')(+e.target.value)} className={inputClass} />
                </div>
                <div className="col-span-2">
                  <label className={labelClass}>Destino del crédito</label>
                  <select value={datos.destino} onChange={(e) => set('destino')(e.target.value)} className={inputClass}>
                    <option>Capital de trabajo</option>
                    <option>Compra de equipo</option>
                    <option>Consumo personal</option>
                    <option>Emergencia médica</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className={labelClass}>Prioridad que declaro</label>
                  <select value={datos.prioridadDeclarada} onChange={(e) => set('prioridadDeclarada')(e.target.value)} className={inputClass}>
                    <option>Normal</option>
                    <option>Urgente</option>
                    <option>Muy urgente</option>
                  </select>
                  <p className="text-[10px] text-muted mt-1">Esta prioridad es declarativa. El sistema calcula la urgencia real.</p>
                </div>
              </div>

              <button onClick={enviar} disabled={!!miSolicitudId} className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition">
                {miSolicitudId ? 'Solicitud enviada' : 'Enviar solicitud'}
              </button>
              {miSolicitudId && (
                <button onClick={reiniciar} className="w-full text-sm text-muted hover:text-primary transition">Hacer otra solicitud</button>
              )}
            </div>
          </Card>

          {/* Estado en vivo */}
          <Card
            title="Estado de mi solicitud"
            subtitle={miSolicitud ? `ID ${miSolicitud.id} · actualizado en vivo` : 'Sigue el avance en tiempo real'}
            action={
              miSolicitud && (
                <span className="flex items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">
                  <RefreshCw size={10} className="animate-spin" style={{ animationDuration: '2s' }} />
                  En vivo
                </span>
              )
            }
          >
            {!miSolicitud ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-14 h-14 rounded-xl surface-muted flex items-center justify-center mb-4 text-muted">
                  <FileText size={24} />
                </div>
                <p className="text-muted text-sm max-w-xs">
                  Aún no has enviado una solicitud. Completa el formulario y presiona <b className="text-primary">Enviar solicitud</b>.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Línea de tiempo */}
                <div className="flex items-center justify-between">
                  {pasos.map((p, i) => {
                    const activo = i <= pasoActivo[miSolicitud.estado] ?? 1;
                    return (
                      <div key={p} className="flex-1 flex items-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${activo ? 'bg-brand-600 text-white' : 'surface-muted text-muted'}`}>
                            {i + 1}
                          </div>
                          <span className={`text-[10px] ${activo ? 'text-brand-600 dark:text-brand-400 font-semibold' : 'text-muted'}`}>{p}</span>
                        </div>
                        {i < pasos.length - 1 && (
                          <div className="flex-1 h-0.5 mx-1" style={{ background: i < (pasoActivo[miSolicitud.estado] ?? 1) ? 'var(--color-brand-600)' : 'var(--border)' }} />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Estado actual */}
                <div className="surface-muted rounded-xl p-4 text-center">
                  <p className="text-[10px] uppercase text-muted tracking-wider mb-1">Estado actual</p>
                  <Badge variant={badgeEstado[miSolicitud.estado] || 'neutral'}>{miSolicitud.estado}</Badge>
                  <p className="text-xs text-muted mt-3">
                    Tiempo estimado: <b className="text-primary">{miSolicitud.tiempoEstimado}</b>
                  </p>
                </div>

                {/* Historial de estados (tiempo real) */}
                {miSolicitud.historialEstados && miSolicitud.historialEstados.length > 0 && (
                  <div className="surface-muted rounded-xl p-4">
                    <p className="text-[10px] font-semibold text-secondary uppercase tracking-wider mb-2">
                      Historial de estados
                    </p>
                    <ul className="space-y-2">
                      {miSolicitud.historialEstados.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs">
                          <Clock size={12} className="text-brand-500 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-primary font-medium">{h.estado}</p>
                            <p className="text-[10px] text-muted">{new Date(h.fecha).toLocaleString()}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Prioridad declarada */}
                <div className="surface-muted rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-secondary">Tu prioridad declarada</span>
                    <Badge variant="neutral">{miSolicitud.prioridadDeclarada}</Badge>
                  </div>
                  {miSolicitud.discrepanciaPrioridad && (
                    <p className="text-xs text-amber-600 dark:text-amber-400">
                      El sistema está revisando tu caso con una prioridad distinta a la declarada.
                    </p>
                  )}
                </div>

                {/* Contraoferta */}
                {miSolicitud.contraoferta && (
                  <div className="bg-brand-500/5 border border-brand-500/20 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Handshake size={16} className="text-brand-600 dark:text-brand-400" />
                      <p className="text-xs font-semibold text-brand-700 dark:text-brand-300 uppercase tracking-wider">
                        {miSolicitud.contraoferta.titulo}
                      </p>
                    </div>
                    <p className="text-xs text-secondary mb-2">{miSolicitud.contraoferta.descripcion}</p>
                    <ul className="space-y-1 text-xs text-secondary">
                      {miSolicitud.contraoferta.acciones.map((a, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-brand-500 mt-0.5">•</span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                    {!citaAgendada ? (
                      <button
                        onClick={agendarCita}
                        className="mt-3 w-full flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium py-2.5 rounded-lg transition"
                      >
                        <Calendar size={14} /> Agendar cita presencial
                      </button>
                    ) : (
                      <div className="mt-3 flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 size={14} />
                        Cita agendada. El analista verá tu caso en la bandeja.
                      </div>
                    )}
                  </div>
                )}

                {/* Notificaciones */}
                <div>
                  <p className="text-[10px] font-semibold text-secondary uppercase tracking-wider mb-2">Notificaciones</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-sm text-secondary">
                      <Bell size={14} className="text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
                      <div>
                        <p>Solicitud recibida correctamente.</p>
                        <p className="text-[10px] text-muted">{new Date(miSolicitud.fecha).toLocaleString()}</p>
                      </div>
                    </li>
                    {miSolicitud.estado === 'Aprobada' && (
                      <li className="flex items-start gap-2 text-sm text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
                        <div>
                          <p>Tu crédito fue aprobado.</p>
                          <p className="text-[10px] opacity-70">Recibirás instrucciones por correo.</p>
                        </div>
                      </li>
                    )}
                    {miSolicitud.estado === 'Rechazada' && (
                      <li className="flex items-start gap-2 text-sm text-red-600 dark:text-red-400">
                        <XCircle size={14} className="mt-0.5 shrink-0" />
                        <div>
                          <p>Tu solicitud fue rechazada.</p>
                          <p className="text-[10px] opacity-70">Revisa la contraoferta o agenda una cita.</p>
                        </div>
                      </li>
                    )}
                    {miSolicitud.estado === 'Cita agendada' && (
                      <li className="flex items-start gap-2 text-sm text-brand-600 dark:text-brand-400">
                        <Calendar size={14} className="mt-0.5 shrink-0" />
                        <div>
                          <p>Cita presencial agendada.</p>
                          <p className="text-[10px] opacity-70">Recibirás confirmación por correo.</p>
                        </div>
                      </li>
                    )}
                  </ul>
                </div>

                <p className="text-[10px] text-muted leading-snug">
                  Esta información es referencial. La decisión final la toma un analista de la cooperativa.
                </p>
              </div>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
}