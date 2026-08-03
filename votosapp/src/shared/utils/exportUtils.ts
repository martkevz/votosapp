import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { type Participant } from "../../types/Participant";

export const exportToExcel = (participants: Participant[]) => {
    // Preparar datos para Excel
    const data = participants
        .filter(participant => participant.active)
        .map(p => ({
            'Nombre': p.full_name,
            'Grado': `${p.grade_id}°`,
            'Votos': p.total_votes,
            'Recaudado ($)': p.total_amount.toFixed(2)
        }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Participantes');
    XLSX.writeFile(wb, `votacion_${new Date().toISOString().slice(0, 10)}.xlsx`);
};

export const exportToPDF = (participants: Participant[]) => {
    const doc = new jsPDF('portrait', 'mm', 'a4');
    const pageWidth = doc.internal.pageSize.getWidth();

    // Título
    doc.setFontSize(18);
    doc.setTextColor('#9D4EDD');
    doc.text('Reina y Rey de la Escuela 2026 - Reporte de Votación', pageWidth / 2, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.setTextColor('#333');
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, pageWidth / 2, 30, { align: 'center' });

    // Tabla
    autoTable(doc, {
        startY: 35,
        head: [['Nombre', 'Grado', 'Votos', 'Recaudado ($)']],
        body: participants
            .filter(participant => participant.active)
            .map(p => [
                p.full_name,
                `${p.grade_id}°`,
                p.total_votes.toString(),
                p.total_amount.toFixed(2)
            ]),
        theme: 'striped',
        headStyles: { fillColor: '#9D4EDD', textColor: '#fff', fontSize: 12 },
        bodyStyles: { fontSize: 10 },
        columnStyles: {
            0: { cellWidth: 70 },
            1: { cellWidth: 30 },
            2: { cellWidth: 30 },
            3: { cellWidth: 40 }
        },
        margin: { left: 14, right: 14 }
    });

    doc.save(`votacion_${new Date().toISOString().slice(0, 10)}.pdf`);
};