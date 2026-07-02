import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const formatValue = (value) => {
    if (value === null || value === undefined || value === '') return '-';
    if (value instanceof Date) return value.toLocaleString();
    return String(value);
};

const normalizeRows = (data) => {
    if (!Array.isArray(data)) return [];

    return data.map((item) => {
        if (item?.monitoring_date || item?.location || item?.system_type || item?.monitored_by) {
            return {
                'Date/Time': formatValue(item.monitoring_date ? new Date(item.monitoring_date) : item.checked_at),
                'Location': formatValue(item.location),
                'System': formatValue(item.system_type),
                'Monitored By': formatValue(item.monitored_by),
                'Status': formatValue(item.status)?.toUpperCase(),
                'Backup Location': formatValue(item.backup_location),
                'Backup File': formatValue(item.backup_file_name),
                'Response Time': formatValue(item.response_time_ms ? `${item.response_time_ms}ms` : item.response_time_ms),
                'Notes': formatValue(item.notes),
                'Created At': formatValue(item.created_at),
                'Server': formatValue(item.server?.name || item.server_name),
                'Probe': formatValue(item.probe_type),
                'Error': formatValue(item.error_message),
            };
        }

        return {
            'Date/Time': formatValue(item.checked_at || item.created_at),
            'Server': formatValue(item.server?.name || item.name),
            'Status': formatValue(item.status)?.toUpperCase(),
            'Probe': formatValue(item.probe_type),
            'Response Time': formatValue(item.response_time_ms ? `${item.response_time_ms}ms` : item.response_time_ms),
            'Notes': formatValue(item.notes),
            'Error': formatValue(item.error_message),
        };
    });
};

export const exportToExcel = (data, filename = 'monitoring_report') => {
    const exportData = normalizeRows(data);
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    worksheet['!cols'] = Object.keys(exportData[0] || {}).map(() => ({ wch: 20 }));
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Export');
    XLSX.writeFile(workbook, `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
};

export const exportToPDF = (data, title = 'Monitoring Report', filters = {}) => {
    const doc = new jsPDF('landscape', 'mm', 'a4');
    const exportData = normalizeRows(data);

    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text(title, 14, 20);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 28);

    let yPos = 35;
    if (Object.keys(filters).length > 0) {
        const lines = [];
        if (filters.location) lines.push(`Location: ${filters.location}`);
        if (filters.system_type) lines.push(`System: ${filters.system_type}`);
        if (filters.date_from) lines.push(`From: ${filters.date_from}`);
        if (filters.date_to) lines.push(`To: ${filters.date_to}`);
        if (filters.status) lines.push(`Status: ${filters.status}`);
        doc.setFontSize(9);
        doc.text(lines.join(' • '), 14, yPos);
        yPos += 8;
    }

    const tableData = exportData.map((row) => Object.values(row).map((value) => formatValue(value).slice(0, 60)));
    const headers = Object.keys(exportData[0] || {});

    doc.autoTable({
        head: [headers],
        body: tableData,
        startY: yPos,
        theme: 'striped',
        styles: { fontSize: 7, cellPadding: 1.5, overflow: 'linebreak' },
        headStyles: { fillColor: [59, 130, 246], textColor: [255, 255, 255], fontStyle: 'bold' },
        alternateRowStyles: { fillColor: [245, 245, 245] },
    });

    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.text(`Page ${i} of ${pageCount}`, doc.internal.pageSize.width - 20, doc.internal.pageSize.height - 10);
    }

    doc.save(`${title.replace(/\s/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`);
};

export const exportCurrentView = (data, format = 'excel', filters = {}) => {
    if (format === 'excel') {
        exportToExcel(data, 'monitoring_report');
    } else if (format === 'pdf') {
        exportToPDF(data, 'Monitoring Report', filters);
    }
};