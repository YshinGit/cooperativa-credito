import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useIsDark } from '../../hooks/useTheme';
import { getColors, glassTooltip, lightTooltip, axisStyle } from './chartTheme';

export default function GraficoRiesgo({ solicitudes }) {
  const isDark = useIsDark();
  const colors = getColors(isDark).risk;
  const counts = { BAJO: 0, MEDIO: 0, ALTO: 0 };
  solicitudes.forEach((s) => { counts[s.riesgo] = (counts[s.riesgo] || 0) + 1; });
  const data = Object.entries(counts).map(([name, value]) => ({ name, value }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} barCategoryGap="30%">
        <defs>
          {Object.entries(colors).map(([k, c]) => (
            <linearGradient key={k} id={`grad-risk-${k}-${isDark ? 'd' : 'l'}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={c} stopOpacity={1} />
              <stop offset="100%" stopColor={c} stopOpacity={0.7} />
            </linearGradient>
          ))}
        </defs>
        <XAxis dataKey="name" tick={axisStyle(isDark)} axisLine={false} tickLine={false} />
        <YAxis allowDecimals={false} tick={axisStyle(isDark)} axisLine={false} tickLine={false} width={28} />
        <Tooltip
          cursor={{ fill: isDark ? 'rgba(148,163,184,0.06)' : 'rgba(100,116,139,0.06)' }}
          contentStyle={isDark ? glassTooltip : lightTooltip}
        />
        <Bar dataKey="value" radius={[6, 6, 0, 0]}>
          {data.map((d) => (
            <Cell key={d.name} fill={`url(#grad-risk-${d.name}-${isDark ? 'd' : 'l'})`} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}