export default function Card({ title, subtitle, action, children, className = '', padding = 'p-6' }) {
  return (
    <div
      className={`surface border border-default rounded-xl shadow-card ${padding} ${className}`}
    >
      {(title || action) && (
        <div className="flex items-start justify-between mb-5">
          <div>
            {title && (
              <h3 className="font-semibold text-base text-primary tracking-tight">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-muted mt-0.5">{subtitle}</p>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}