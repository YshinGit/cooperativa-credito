import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useIsDark } from '../../hooks/useTheme';
import { getColors, glassTooltip, lightTooltip, axisStyle } from './chartTheme';

export default function GraficoPrioridad({ solicitudes }) {
  const isDark = useIsDark();
  const colors = getColors(isDark).priority;
  const counts = { CRITICA: 0, ALTA: 0, MEDIA: 0, BAJA: 0 };
  solicitudes.forEach((s) => { if (s.prioridad?.nivel) counts[s.prioridad.nivel]++; });
  const data = Object.entries(counts).map(([name, value]) => ({ name, value }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} layout="vertical" margin={{ left: 10 }} barCategoryGap="35%">
        <defs>
          {Object.entries(colors).map(([k, c]) => (
            <linearGradient key={k} id={`grad-p-${k}-${isDark ? 'd' : 'l'}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={c} stopOpacity={1} />
              <stop offset="100%" stopColor={c} stopOpacity={0.7} />
            </linearGradient>
          ))}
        </defs>
        <XAxis type="number" tick={axisStyle(isDark)} allowDecimals={false} axisLine={false} tickLine={false} />
        <YAxis type="category" dataKey="name" tick={axisStyle(isDark)} width={70} axisLine={false} tickLine={false} />
        <Tooltip
          cursor={{ fill: isDark ? 'rgba(148,163,184,0.06)' : 'rgba(100,116,139,0.06)' }}
          contentStyle={isDark ? glassTooltip : lightTooltip}
        />
        <Bar dataKey="value" radius={[0, 6, 6, 0]}>
          {data.map((d) => (
            <Cell key={d.name} fill={`url(#grad-p-${d.name}-${isDark ? 'd' : 'l'})`} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}