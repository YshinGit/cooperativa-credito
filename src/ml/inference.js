import modelo from './modelo.json';

export function predecirProbabilidad(features) {
  const z = features.map((x, i) => (x - modelo.means[i]) / modelo.stds[i]);
  const logit = modelo.intercept + z.reduce((s, xi, i) => s + xi * modelo.weights[i], 0);
  return 1 / (1 + Math.exp(-logit));
}

export function calcularPrioridad({ probabilidad, monto, antiguedad, cuotaIngreso }) {
  if (cuotaIngreso > 0.4) return { nivel: 'URGENTE', regla: 'Cuota/ingreso > 40%' };
  if (probabilidad < 0.3 && monto > 10000) return { nivel: 'PRIORITARIA', regla: 'Riesgo alto + monto alto' };
  if (antiguedad < 6) return { nivel: 'NORMAL', regla: 'Socio nuevo' };
  if (probabilidad < 0.5) return { nivel: 'NORMAL', regla: 'Modelo ML' };
  return { nivel: 'ESTANDAR', regla: 'Modelo ML' };
}

function analizarFactores({ ingresos, monto, antiguedad, historial, cuotaIngreso, probabilidad }) {
  const favor = [];
  const riesgo = [];
  const reglas = [];

  if (ingresos >= 4000) favor.push(`Ingresos altos (S/ ${ingresos.toLocaleString()})`);
  if (antiguedad >= 24) favor.push(`Socio antiguo (${antiguedad} meses)`);
  if (historial === 2) favor.push('Historial de pagos bueno');
  if (cuotaIngreso <= 0.25) favor.push(`Cuota/ingreso bajo (${Math.round(cuotaIngreso * 100)}%)`);
  if (monto <= ingresos * 3) favor.push('Monto acorde a los ingresos');

  if (cuotaIngreso > 0.4) {
    riesgo.push(`Cuota/ingreso elevado (${Math.round(cuotaIngreso * 100)}%)`);
    reglas.push('Regla: cuota/ingreso > 40% → prioridad URGENTE');
  }
  if (historial === 0) riesgo.push('Historial de pagos malo');
  if (antiguedad < 6) {
    riesgo.push(`Socio nuevo (${antiguedad} meses)`);
    reglas.push('Regla: antigüedad < 6 meses → prioridad NORMAL');
  }
  if (monto > ingresos * 6) riesgo.push('Monto > 6x ingresos mensuales');
  if (probabilidad < 0.3) riesgo.push('Probabilidad de aprobación baja (<30%)');

  const features = ['ingresos', 'monto', 'antiguedad', 'historial', 'cuotaIngreso'];
  const valores = [ingresos, monto, antiguedad, historial, cuotaIngreso];
  const contribuciones = features.map((f, i) => {
    const z = (valores[i] - modelo.means[i]) / modelo.stds[i];
    return { feature: f, aporte: z * modelo.weights[i] };
  }).sort((a, b) => Math.abs(b.aporte) - Math.abs(a.aporte)).slice(0, 4);

  return { favor, riesgo, reglas, contribuciones };
}

function calcularRecomendacion(probabilidad, score, cuotaIngreso, historial) {
  if (cuotaIngreso > 0.5 || historial === 0 || score < 35) return 'RECHAZAR';
  if (cuotaIngreso > 0.4 || probabilidad < 0.5 || score < 65) return 'REVISAR';
  return 'APROBAR';
}

// NUEVO: genera una contraoferta cuando el sistema recomienda rechazar
function generarContraoferta({ ingresos, monto, cuotaIngreso, historial, recomendacion }) {
  if (recomendacion !== 'RECHAZAR') return null;

  // Regla 1: reducir monto para que la cuota/ingreso baje a 35%
  const montoSugerido = Math.round((ingresos * 0.35) / cuotaIngreso / 500) * 500;
  const montoFinal = Math.min(montoSugerido, monto);

  // Regla 2: si el historial es malo, pedir plan de regularización
  if (historial === 0) {
    return {
      tipo: 'PLAN_REGULARIZACION',
      titulo: 'Plan de regularización',
      descripcion: 'El socio debe regularizar su historial de pagos antes de acceder a un nuevo crédito.',
      montoSugerido: null,
      acciones: [
        'Pagar las cuotas vencidas pendientes',
        'Esperar 3 meses con historial limpio',
        'Volver a solicitar el crédito',
      ],
    };
  }

  // Regla 3: reducir monto o ampliar plazo
  return {
    tipo: 'MONTO_REDUCIDO',
    titulo: 'Contraoferta: monto reducido',
    descripcion: `Se sugiere aprobar S/ ${montoFinal.toLocaleString()} en lugar de S/ ${monto.toLocaleString()} para mantener la cuota dentro del límite institucional.`,
    montoSugerido: montoFinal,
    acciones: [
      `Monto sugerido: S/ ${montoFinal.toLocaleString()}`,
      'Plazo: mantener o ampliar según evaluación',
      'El socio puede aceptar la contraoferta o agendar una cita presencial',
    ],
  };
}

export function evaluarSolicitud(datos) {
  const { ingresos, monto, antiguedad, historial, cuotaIngreso } = datos;
  const prob = predecirProbabilidad([ingresos, monto, antiguedad, historial, cuotaIngreso]);
  const riesgo = prob > 0.7 ? 'BAJO' : prob > 0.4 ? 'MEDIO' : 'ALTO';
  const prioridad = calcularPrioridad({ probabilidad: prob, monto, antiguedad, cuotaIngreso });
  const tiempoEstimado =
    prioridad.nivel === 'URGENTE' ? '2 h' :
    prioridad.nivel === 'PRIORITARIA' ? '4 h' :
    prioridad.nivel === 'NORMAL' ? '8 h' : '24 h';

  const { favor, riesgo: factoresRiesgo, reglas, contribuciones } =
    analizarFactores({ ...datos, probabilidad: prob });

  const score = Math.round(prob * 100);
  const recomendacion = calcularRecomendacion(prob, score, cuotaIngreso, historial);

  const percentil = Math.min(99, Math.max(1, Math.round(prob * 100 + (Math.random() * 10 - 5))));

  // Prioridad declarada vs calculada
  const prioridadDeclarada = datos.prioridadDeclarada || 'Normal';
  const mapa = { 'Normal': 'ESTANDAR', 'Urgente': 'PRIORITARIA', 'Muy urgente': 'URGENTE' };
  const prioridadDeclaradaNivel = mapa[prioridadDeclarada] || 'ESTANDAR';
  const discrepanciaPrioridad =
    (prioridadDeclaradaNivel === 'URGENTE' && prioridad.nivel === 'ESTANDAR') ||
    (prioridadDeclaradaNivel === 'ESTANDAR' && prioridad.nivel === 'URGENTE');

  const mensajeDiscrepancia = discrepanciaPrioridad
    ? `El socio declaró "${prioridadDeclarada}", pero el análisis sugiere prioridad ${prioridad.nivel}. Revisar con cautela: la urgencia declarada no está respaldada por los datos.`
    : null;

  // Contraoferta
  const contraoferta = generarContraoferta({
    ingresos, monto, cuotaIngreso, historial, recomendacion,
  });

  let sugerencia = null;
  if (recomendacion === 'REVISAR' && monto > ingresos * 4) {
    sugerencia = `Aprobar monto menor (S/ ${Math.round(ingresos * 4).toLocaleString()})`;
  }

  return {
    probabilidad: prob,
    score,
    percentil,
    riesgo,
    prioridad,
    tiempoEstimado,
    recomendacion,
    factoresFavor: favor,
    factoresRiesgo,
    reglasInstitucionales: reglas.length ? reglas : ['Ninguna regla crítica activada'],
    contribuciones,
    sugerencia,
    prioridadDeclarada,
    prioridadDeclaradaNivel,
    discrepanciaPrioridad,
    mensajeDiscrepancia,
    contraoferta,
  };
}