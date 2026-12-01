import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useIsDark } from '../../hooks/useTheme';
import { getColors, glassTooltip, lightTooltip } from './chartTheme';

export default function GraficoEstados({ solicitudes }) {
  const isDark = useIsDark();
  const colors = getColors(isDark).states;
  const counts = {};
  solicitudes.forEach((s) => { counts[s.estado] = (counts[s.estado] || 0) + 1; });
  const data = Object.entries(counts).map(([name, value]) => ({ name, value }));

  if (data.length === 0) {
    return <div className="h-[240px] flex items-center justify-center text-sm text-muted">Sin datos para mostrar.</div>;
  }

  const total = data.reduce((a, d) => a + d.value, 0);

  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={62}
            outerRadius={88}
            paddingAngle={2}
            stroke="none"
          >
            {data.map((d) => (
              <Cell key={d.name} fill={colors[d.name] || '#94a3b8'} />
            ))}
          </Pie>
          <Tooltip contentStyle={isDark ? glassTooltip : lightTooltip} />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <p className="text-[10px] uppercase tracking-wider text-muted">Total</p>
        <p className="text-2xl font-bold text-primary font-mono">{total}</p>
      </div>
      <div className="flex items-center justify-center gap-4 mt-2">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ background: colors[d.name] }} />
            <span className="text-[11px] text-secondary">{d.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}