import { ClipboardCheck, LayoutDashboard, ListChecks, LogOut } from 'lucide-react';

const items = [
  { id: 'bandeja', label: 'Bandeja', icon: ClipboardCheck },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'solicitudes', label: 'Solicitudes', icon: ListChecks },
];

export default function Sidebar({ vista, setVista, onSalir }) {
  return (
    <aside className="w-60 surface border-r border-default flex flex-col">
      <div className="h-16 flex items-center gap-3 px-6 border-b border-default">
        <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center font-bold text-sm">
          C
        </div>
        <div>
          <p className="font-semibold text-sm text-primary">Andina</p>
          <p className="text-[10px] text-muted uppercase tracking-wide">Créditos</p>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {items.map(({ id, label, icon: Icon }) => {
          const active = vista === id;
          return (
            <button
              key={id}
              onClick={() => setVista(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                active
                  ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400'
                  : 'text-secondary hover:surface-muted'
              }`}
            >
              <Icon size={16} />
              {label}
              {active && <span className="ml-auto w-1 h-1 rounded-full bg-brand-600" />}
            </button>
          );
        })}
      </nav>
      <button
        onClick={onSalir}
        className="m-3 flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted hover:surface-muted transition"
      >
        <LogOut size={16} /> Salir
      </button>
    </aside>
  );
}