import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useIsDark } from '../../hooks/useTheme';
import { getColors, glassTooltip, lightTooltip, axisStyle } from './chartTheme';

export default function GraficoRiesgoEvitado({ solicitudes }) {
  const isDark = useIsDark();
  const colors = getColors(isDark).risk;
  const rechazadas = solicitudes.filter((s) => s.estado === 'Rechazada');
  const data = ['BAJO', 'MEDIO', 'ALTO'].map((nivel) => ({
    name: nivel,
    monto: rechazadas.filter((s) => s.riesgo === nivel).reduce((a, s) => a + s.monto, 0),
  }));

  if (rechazadas.length === 0) {
    return <div className="h-[240px] flex items-center justify-center text-sm text-muted">Aún no hay solicitudes rechazadas.</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} barCategoryGap="30%">
        <defs>
          {Object.entries(colors).map(([k, c]) => (
            <linearGradient key={k} id={`grad-ev-${k}-${isDark ? 'd' : 'l'}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={c} stopOpacity={1} />
              <stop offset="100%" stopColor={c} stopOpacity={0.7} />
            </linearGradient>
          ))}
        </defs>
        <XAxis dataKey="name" tick={axisStyle(isDark)} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle(isDark)} tickFormatter={(v) => `S/${v / 1000}k`} axisLine={false} tickLine={false} width={45} />
        <Tooltip
          formatter={(v) => `S/ ${v.toLocaleString()}`}
          cursor={{ fill: isDark ? 'rgba(148,163,184,0.06)' : 'rgba(100,116,139,0.06)' }}
          contentStyle={isDark ? glassTooltip : lightTooltip}
        />
        <Bar dataKey="monto" radius={[6, 6, 0, 0]}>
          {data.map((d) => (
            <Cell key={d.name} fill={`url(#grad-ev-${d.name}-${isDark ? 'd' : 'l'})`} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}