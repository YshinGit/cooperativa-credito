export default function ReglasAplicadas({ resultado }) {
  return (
    <div className="bg-slate-50 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
          ¿Cómo se calculó?
        </p>
        <span className="text-[10px] bg-white border border-slate-200 rounded-full px-2 py-0.5 text-slate-500">
          Reglas + Modelo ML
        </span>
      </div>

      {/* Reglas institucionales */}
      <div>
        <p className="text-[11px] font-semibold text-slate-500 mb-1">Reglas institucionales aplicadas</p>
        <ul className="space-y-1 text-xs text-slate-600">
          {resultado.reglasInstitucionales.map((r, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-brand-500 mt-0.5">•</span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Contribución del modelo */}
      <div>
        <p className="text-[11px] font-semibold text-slate-500 mb-1">Contribución del modelo ML</p>
        <div className="grid grid-cols-2 gap-2">
          {resultado.contribuciones.map((c, i) => (
            <div key={i} className="flex items-center justify-between bg-white rounded-lg px-3 py-1.5 border border-slate-100">
              <span className="text-xs text-slate-600 capitalize">{c.feature}</span>
              <span className={`text-xs font-semibold ${c.aporte >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {c.aporte >= 0 ? '+' : ''}{c.aporte.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[10px] text-slate-400 leading-snug">
        Las reglas institucionales tienen prioridad sobre el modelo. El modelo no decide solo: propone, y el analista valida.
      </p>
    </div>
  );
}