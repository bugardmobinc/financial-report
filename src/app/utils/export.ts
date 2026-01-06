import * as XLSX from 'xlsx';
import { Transaction } from '../types';
import { format, parseISO } from 'date-fns';

export const exportToExcel = (transactions: Transaction[], filename: string = 'financial-report') => {
  // Prepare data for Excel
  const data = transactions.map(t => ({
    'Tanggal': format(parseISO(t.date), 'dd/MM/yyyy'),
    'Jenis': t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
    'Kategori': t.category,
    'Nominal': t.amount,
    'Catatan': t.note || '-',
  }));

  // Create worksheet
  const ws = XLSX.utils.json_to_sheet(data);

  // Set column widths
  ws['!cols'] = [
    { wch: 12 }, // Tanggal
    { wch: 15 }, // Jenis
    { wch: 20 }, // Kategori
    { wch: 15 }, // Nominal
    { wch: 30 }, // Catatan
  ];

  // Create workbook
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Transaksi');

  // Generate file
  XLSX.writeFile(wb, `${filename}_${format(new Date(), 'yyyy-MM-dd')}.xlsx`);
};
