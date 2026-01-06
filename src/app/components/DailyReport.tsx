import { useState } from 'react';
import { Header } from './Header';
import { SummaryCards } from './SummaryCards';
import { TransactionList } from './TransactionList';
import { ArrowLeft, Download } from 'lucide-react';
import { getDailySummary } from '../utils/calculations';
import { getTransactions } from '../utils/storage';
import { exportToExcel } from '../utils/export';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

interface DailyReportProps {
  onBack: () => void;
  onEditTransaction?: (transaction: any) => void;
}

export function DailyReport({ onBack, onEditTransaction }: DailyReportProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const transactions = getTransactions();
  const dailySummary = getDailySummary(transactions, parseISO(selectedDate));

  const handleExport = () => {
    exportToExcel(
      dailySummary.transactions,
      `laporan-harian-${format(parseISO(selectedDate), 'yyyy-MM-dd')}`
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Laporan Harian"
        rightAction={
          <button
            onClick={onBack}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        }
      />

      <div className="p-4 space-y-4">
        {/* Date Picker */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">Pilih Tanggal</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Date Display */}
        <div className="text-center py-2">
          <div className="text-sm text-gray-600">
            {format(parseISO(selectedDate), 'EEEE, d MMMM yyyy', { locale: id })}
          </div>
        </div>

        {/* Export Button */}
        {dailySummary.transactions.length > 0 && (
          <button
            onClick={handleExport}
            className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Excel</span>
          </button>
        )}
      </div>

      {/* Summary */}
      <SummaryCards
        totalIncome={dailySummary.income}
        totalExpense={dailySummary.expense}
        balance={dailySummary.balance}
      />

      {/* Transactions */}
      <div className="mt-4">
        <div className="px-4 mb-2">
          <div className="text-sm text-gray-700">
            Total: {dailySummary.transactions.length} transaksi
          </div>
        </div>
        <TransactionList
          transactions={dailySummary.transactions}
          onEdit={onEditTransaction}
        />
      </div>
    </div>
  );
}
