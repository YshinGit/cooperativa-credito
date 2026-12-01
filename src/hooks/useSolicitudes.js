import { useState, useEffect, useCallback, useRef } from 'react';
import { evaluarSolicitud } from '../ml/inference';

const STORAGE_KEY = 'cooperativa_solicitudes';

function leerStorage() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function useSolicitudes() {
  const [solicitudes, setSolicitudes] = useState(leerStorage);
  const ultimoJSON = useRef(JSON.stringify(solicitudes));

  // Persistir
  useEffect(() => {
    const json = JSON.stringify(solicitudes);
    if (json !== ultimoJSON.current) {
      localStorage.setItem(STORAGE_KEY, json);
      ultimoJSON.current = json;
      window.dispatchEvent(new Event('solicitudes-updated'));
    }
  }, [solicitudes]);

  // Escuchar cambios de otras pestañas / roles
  useEffect(() => {
    const sync = () => {
      const fresh = leerStorage();
      const json = JSON.stringify(fresh);
      if (json !== ultimoJSON.current) {
        setSolicitudes(fresh);
        ultimoJSON.current = json;
      }
    };
    const handler = () => sync();
    window.addEventListener('storage', handler);
    window.addEventListener('solicitudes-updated', handler);

    // Polling ligero: cada 1.5s revisa localStorage (para tiempo real entre vistas)
    const interval = setInterval(sync, 1500);

    return () => {
      window.removeEventListener('storage', handler);
      window.removeEventListener('solicitudes-updated', handler);
      clearInterval(interval);
    };
  }, []);

  const evaluar = useCallback((datos, origen = 'presencial') => {
    const resultado = evaluarSolicitud(datos);
    const nueva = {
      id: `SOL-${String(Date.now()).slice(-4)}`,
      ...datos,
      ...resultado,
      estado: 'En evaluación',
      origen,
      fecha: new Date().toISOString(),
      historialEstados: [{ estado: 'En evaluación', fecha: new Date().toISOString() }],
    };
    setSolicitudes((prev) => [nueva, ...prev]);
    return nueva;
  }, []);

  const cambiarEstado = useCallback((id, nuevoEstado) => {
    setSolicitudes((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const historial = s.historialEstados || [];
        return {
          ...s,
          estado: nuevoEstado,
          historialEstados: [
            ...historial,
            { estado: nuevoEstado, fecha: new Date().toISOString() },
          ],
        };
      })
    );
  }, []);

  return { solicitudes, evaluar, cambiarEstado };
}