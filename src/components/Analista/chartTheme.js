// Paleta dual: pastel (claro) y neón (oscuro)
export const chartColors = {
  light: {
    risk: { BAJO: '#86efac', MEDIO: '#fcd34d', ALTO: '#fca5a5' },
    states: { 'En evaluación': '#93c5fd', 'Aprobada': '#86efac', 'Rechazada': '#fca5a5' },
    priority: { CRITICA: '#fca5a5', ALTA: '#fdba74', MEDIA: '#fcd34d', BAJA: '#86efac' },
    brand: '#93c5fd',
  },
  dark: {
    risk: { BAJO: '#4ade80', MEDIO: '#fbbf24', ALTO: '#f87171' },
    states: { 'En evaluación': '#60a5fa', 'Aprobada': '#4ade80', 'Rechazada': '#f87171' },
    priority: { CRITICA: '#f87171', ALTA: '#fb923c', MEDIA: '#fbbf24', BAJA: '#4ade80' },
    brand: '#60a5fa',
  },
};

export const getColors = (isDark) => (isDark ? chartColors.dark : chartColors.light);

export const glassTooltip = {
  background: 'rgba(15, 23, 42, 0.85)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  borderRadius: 10,
  fontSize: 12,
  color: '#f1f5f9',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.45)',
  padding: '8px 12px',
};

export const lightTooltip = {
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  borderRadius: 10,
  fontSize: 12,
  color: '#0f172a',
  boxShadow: '0 8px 32px rgba(15, 23, 42, 0.1)',
  padding: '8px 12px',
};

export const axisStyle = (isDark) => ({
  fontSize: 11,
  fill: isDark ? '#94a3b8' : '#64748b',
  fontWeight: 500,
});