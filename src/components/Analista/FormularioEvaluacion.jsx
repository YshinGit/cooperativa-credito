import { useState } from 'react';
import SliderField from './SliderField';
import Card from '../Layout/Card';

const inputClass =
  'w-full surface border border-default rounded-lg px-3 py-2.5 text-sm text-primary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition';
const labelClass = 'text-xs font-medium text-secondary mb-1 block';

export default function FormularioEvaluacion({ onEvaluar }) {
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
  });

  const set = (k) => (v) => setDatos((d) => ({ ...d, [k]: v }));

  return (
    <Card
      title="Datos de la Solicitud"
      subtitle="Información del socio y contexto del crédito"
    >
      <div className="space-y-5">
        {/* Identidad */}
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className={labelClass}>Nombre del socio</label>
            <input
              value={datos.nombre}
              onChange={(e) => set('nombre')(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>DNI</label>
            <input
              value={datos.dni}
              onChange={(e) => set('dni')(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Código de socio</label>
            <input
              value={datos.codigoSocio}
              onChange={(e) => set('codigoSocio')(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <hr className="border-default" />

        {/* Sliders */}
        <SliderField label="Ingresos mensuales" value={datos.ingresos} onChange={set('ingresos')} min={1000} max={8000} step={100} unit="S/ " />
        <SliderField label="Monto solicitado" value={datos.monto} onChange={set('monto')} min={1000} max={30000} step={500} unit="S/ " />
        <SliderField label="Antigüedad como socio (meses)" value={datos.antiguedad} onChange={set('antiguedad')} min={1} max={120} />
        <SliderField label="Cuota / Ingreso" value={Math.round(datos.cuotaIngreso * 100)} onChange={(v) => set('cuotaIngreso')(v / 100)} min={5} max={60} unit="%" />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Historial de pagos</label>
            <select
              value={datos.historial}
              onChange={(e) => set('historial')(Number(e.target.value))}
              className={inputClass}
            >
              <option value={0}>Malo</option>
              <option value={1}>Regular</option>
              <option value={2}>Bueno</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Destino del crédito</label>
            <select
              value={datos.destino}
              onChange={(e) => set('destino')(e.target.value)}
              className={inputClass}
            >
              <option>Capital de trabajo</option>
              <option>Compra de equipo</option>
              <option>Consumo personal</option>
              <option>Emergencia médica</option>
            </select>
          </div>
        </div>

        <SliderField label="Plazo (meses)" value={datos.plazoMeses} onChange={set('plazoMeses')} min={6} max={60} step={6} unit="" />

        <button
          onClick={() => onEvaluar(datos)}
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Evaluar Solicitud
        </button>
      </div>
    </Card>
  );
}