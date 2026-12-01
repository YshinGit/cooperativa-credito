import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import html2canvas from 'html2canvas';

export default function BotonReporte({ solicitudes }) {
  const capturarGraficoRiesgo = async () => {
    const el = document.getElementById('chart-riesgo');
    if (!el) return null;
    const canvas = await html2canvas(el, { backgroundColor: '#ffffff', scale: 2 });
    return canvas.toDataURL('image/png');
  };

  const descargar = async () => {
    const doc = new jsPDF('p', 'mm', 'a4');
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 14;

    // Datos calculados
    const total = solicitudes.length;
    const aprobadas = solicitudes.filter((s) => s.estado === 'Aprobada').length;
    const rechazadas = solicitudes.filter((s) => s.estado === 'Rechazada').length;
    const criticas = solicitudes.filter((s) => s.prioridad?.nivel === 'CRITICA').length;
    const montoTotal = solicitudes.reduce((a, s) => a + s.monto, 0);
    const montoEvitado = solicitudes.filter((s) => s.estado === 'Rechazada').reduce((a, s) => a + s.monto, 0);
    const tasaAprobacion = total ? Math.round((aprobadas / total) * 100) : 0;

    // ---- Encabezado ----
    doc.setFillColor(42, 90, 224);
    doc.rect(0, 0, pageW, 26, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(15);
    doc.text('Reporte de Evaluaciones de Crédito', margin, 13);
    doc.setFontSize(9);
    doc.text(`Cooperativa Andina · ${new Date().toLocaleString()}`, margin, 20);

    // ---- Resumen ejecutivo ----
    let y = 38;
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(12);
    doc.text('Resumen ejecutivo', margin, y);
    y += 6;

    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    const resumenTexto = [
      `Se evaluaron ${total} solicitudes de crédito en la sesión actual.`,
      `Se aprobaron ${aprobadas} (${tasaAprobacion}% del total) y se rechazaron ${rechazadas}.`,
      `Se identificaron ${criticas} casos críticos que requirieron revisión prioritaria.`,
      `El monto total solicitado asciende a S/ ${montoTotal.toLocaleString()}.`,
      `La exposición al riesgo evitada por rechazos es de S/ ${montoEvitado.toLocaleString()}.`,
    ];
    resumenTexto.forEach((linea) => {
      const lineas = doc.splitTextToSize(linea, pageW - margin * 2);
      doc.text(lineas, margin, y);
      y += lineas.length * 5 + 1;
    });

    // ---- Métricas en cajas ----
    y += 4;
    const boxW = (pageW - margin * 2 - 12) / 4;
    const boxH = 18;
    const metricas = [
      { label: 'Total', value: total },
      { label: 'Aprobadas', value: aprobadas },
      { label: 'Rechazadas', value: rechazadas },
      { label: 'Críticas', value: criticas },
    ];
    metricas.forEach((m, i) => {
      const x = margin + i * (boxW + 4);
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(x, y, boxW, boxH, 2, 2, 'F');
      doc.setFontSize(7);
      doc.setTextColor(100, 116, 139);
      doc.text(m.label.toUpperCase(), x + 3, y + 6);
      doc.setFontSize(13);
      doc.setTextColor(15, 23, 42);
      doc.text(String(m.value), x + 3, y + 14);
    });
    y += boxH + 10;

    // ---- Gráfico de distribución de riesgo ----
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('Distribución de riesgo', margin, y);
    y += 4;

    const img = await capturarGraficoRiesgo();
    if (img) {
      const imgW = pageW - margin * 2;
      const imgH = 70;
      doc.addImage(img, 'PNG', margin, y, imgW, imgH);
      y += imgH + 8;
    } else {
      doc.setFontSize(9);
      doc.setTextColor(148, 163, 184);
      doc.text('(Gráfico no disponible en esta sesión)', margin, y + 4);
      y += 10;
    }

    // ---- Análisis de riesgo textual ----
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('Análisis de riesgo', margin, y);
    y += 6;

    const porRiesgo = ['BAJO', 'MEDIO', 'ALTO'].map((nivel) => {
      const items = solicitudes.filter((s) => s.riesgo === nivel);
      const monto = items.reduce((a, s) => a + s.monto, 0);
      return { nivel, count: items.length, monto };
    });

    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    porRiesgo.forEach((r) => {
      doc.text(
        `Riesgo ${r.nivel}: ${r.count} solicitudes · S/ ${r.monto.toLocaleString()} en exposición`,
        margin,
        y
      );
      y += 5;
    });

    // ---- Página 2: tabla detallada ----
    doc.addPage();
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text('Detalle de solicitudes', margin, 20);

    autoTable(doc, {
      startY: 26,
      margin: { left: margin, right: margin },
      head: [['ID', 'Socio', 'Monto', 'Riesgo', 'Prioridad', 'Prob.', 'Estado']],
      body: solicitudes.map((s) => [
        s.id,
        s.nombre || '—',
        `S/ ${s.monto.toLocaleString()}`,
        s.riesgo,
        s.prioridad.nivel,
        `${Math.round(s.probabilidad * 100)}%`,
        s.estado,
      ]),
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [42, 90, 224], textColor: 255 },
      alternateRowStyles: { fillColor: [248, 250, 252] },
    });

    // ---- Footer ----
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text(
  `Página ${i} de ${pageCount} · Cooperativa Andina`,
  pageW / 2,
  doc.internal.pageSize.getHeight() - 8,
  { align: 'center' }
);
    }

    doc.save(`reporte-${new Date().toISOString().slice(0, 10)}.pdf`);
  };

  return (
    <button
      onClick={descargar}
      disabled={solicitudes.length === 0}
      className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition"
    >
      <Download size={16} /> Descargar reporte PDF
    </button>
  );
}