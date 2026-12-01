import { useState } from 'react';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import FormularioEvaluacion from './components/Analista/FormularioEvaluacion';
import BandejaSolicitudes from './components/Analista/BandejaSolicitudes';
import VistaRevision from './components/Analista/VistaRevision';
import Dashboard from './components/Analista/Dashboard';
import TablaSolicitudes from './components/Analista/TablaSolicitudes';
import VistaSocio from './components/Socio/VistaSocio';
import { useSolicitudes } from './hooks/useSolicitudes';
import { useTheme } from './hooks/useTheme';

export default function App() {
  useTheme();

  const [rol, setRol] = useState(null);
  const [vista, setVista] = useState('bandeja');
  const [solicitudRevisando, setSolicitudRevisando] = useState(null);
  const [modoPresencial, setModoPresencial] = useState(false);
  const { solicitudes, evaluar, cambiarEstado } = useSolicitudes();

  const handleNuevaPresencial = () => {
    setModoPresencial(true);
    setSolicitudRevisando(null);
  };

  const handleEvaluarPresencial = (datos) => {
    const nueva = evaluar(datos, 'presencial');
    setModoPresencial(false);
    setSolicitudRevisando(nueva.id);
  };

  const handleCambiarEstado = (id, estado) => {
    cambiarEstado(id, estado);
  };

  const handleAgendarCita = (resultado) => {
    alert(`Cita agendada para ${resultado.nombre || 'el socio'}. Se enviará confirmación por correo.`);
  };

  // ---------- Selector de rol ----------
  if (!rol) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-app)' }}>
        <div className="surface border border-default rounded-2xl shadow-elevated p-10 w-full max-w-md text-center">
          <div className="w-14 h-14 bg-brand-600 rounded-xl mx-auto mb-6 flex items-center justify-center text-white text-xl font-bold">C</div>
          <h1 className="text-2xl font-bold text-primary tracking-tight mb-1">Cooperativa Andina</h1>
          <p className="text-sm text-muted mb-8">Sistema Inteligente de Créditos</p>
          <div className="space-y-3">
            <button onClick={() => setRol('analista')} className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 rounded-lg transition">Entrar como Analista</button>
            <button onClick={() => setRol('socio')} className="w-full surface border border-default hover:border-brand-500 text-primary font-semibold py-3 rounded-lg transition">Entrar como Socio</button>
          </div>
        </div>
      </div>
    );
  }

  if (rol === 'socio') return <VistaSocio onSalir={() => setRol(null)} />;

  // ---------- Vista Analista ----------
  const solicitudActual = solicitudes.find((s) => s.id === solicitudRevisando) || null;

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg-app)' }}>
      <Sidebar vista={vista} setVista={setVista} onSalir={() => setRol(null)} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-6 space-y-6 overflow-y-auto">
          {vista === 'bandeja' && (
            modoPresencial ? (
              <div className="max-w-2xl mx-auto space-y-4">
                <button onClick={() => setModoPresencial(false)} className="text-sm text-secondary hover:text-primary">← Volver a la bandeja</button>
                <FormularioEvaluacion onEvaluar={handleEvaluarPresencial} />
              </div>
            ) : solicitudRevisando ? (
              <VistaRevision
                solicitud={solicitudActual}
                onVolver={() => setSolicitudRevisando(null)}
                onCambiarEstado={handleCambiarEstado}
                onAgendarCita={handleAgendarCita}
              />
            ) : (
              <BandejaSolicitudes
                solicitudes={solicitudes}
                onRevisar={(id) => setSolicitudRevisando(id)}
                onNuevaPresencial={handleNuevaPresencial}
              />
            )
          )}

          {vista === 'dashboard' && <Dashboard solicitudes={solicitudes} />}

          {vista === 'solicitudes' && (
            <TablaSolicitudes solicitudes={solicitudes} onCambiarEstado={handleCambiarEstado} />
          )}
        </main>
      </div>
    </div>
  );
}