export default function SliderField({ label, value, onChange, min, max, step = 1, unit = '' }) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <label className="text-xs font-medium text-secondary">{label}</label>
        <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 font-mono">
          {unit}{value.toLocaleString()}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="flex justify-between text-[10px] text-muted mt-1 font-mono">
        <span>{unit}{min.toLocaleString()}</span>
        <span>{unit}{max.toLocaleString()}</span>
      </div>
    </div>
  );
}