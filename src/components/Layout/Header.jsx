import { Moon, Sun, Bell } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header className="h-16 surface border-b border-default flex items-center justify-between px-6">
      <div>
        <h2 className="font-semibold text-base text-primary tracking-tight">
          Panel de Evaluación
        </h2>
        <p className="text-xs text-muted">Cooperativa Andina · Sistema de Créditos</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          className="w-9 h-9 rounded-lg border border-default surface-muted flex items-center justify-center text-secondary hover:text-primary transition"
          title={theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        <button className="w-9 h-9 rounded-lg border border-default surface-muted flex items-center justify-center text-secondary hover:text-primary transition relative">
          <Bell size={16} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-brand-600 rounded-full" />
        </button>
        <div className="flex items-center gap-3 pl-3 border-l border-default">
          <div className="text-right">
            <p className="text-sm font-medium text-primary">Juan Pérez</p>
            <p className="text-xs text-muted">Analista de Créditos</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-semibold">
            JP
          </div>
        </div>
      </div>
    </header>
  );
}