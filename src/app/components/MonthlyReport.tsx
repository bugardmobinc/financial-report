import { useState } from 'react';
import { Header } from './Header';
import { SummaryCards } from './SummaryCards';
import { ArrowLeft, Download, ChevronDown, ChevronUp } from 'lucide-react';
import { getMonthlySummary, formatCurrency } from '../utils/calculations';
import { getTransactions } from '../utils/storage';
import { exportToExcel } from '../utils/export';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

interface MonthlyReportProps {
  onBack: () => void;
  onEditTransaction?: (transaction: any) => void;
}

export function MonthlyReport({ onBack, onEditTransaction }: MonthlyReportProps) {
  const [selectedMonth, setSelectedMonth] = useState(
    format(new Date(), 'yyyy-MM')
  );
  const [expandedDate, setExpandedDate] = useState<string | null>(null);
  
  const transactions = getTransactions();
  const monthlySummary = getMonthlySummary(
    transactions,
    parseISO(`${selectedMonth}-01`)
  );

  const handleExport = () => {
    const allTransactions = monthlySummary.dailySummaries.flatMap(d => d.transactions);
    exportToExcel(
      allTransactions,
      `laporan-bulanan-${selectedMonth}`
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Laporan Bulanan"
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
        {/* Month Picker */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">Pilih Bulan</label>
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Month Display */}
        <div className="text-center py-2">
          <div className="text-sm text-gray-600">
            {format(parseISO(`${selectedMonth}-01`), 'MMMM yyyy', { locale: id })}
          </div>
        </div>

        {/* Export Button */}
        {monthlySummary.dailySummaries.length > 0 && (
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
        totalIncome={monthlySummary.income}
        totalExpense={monthlySummary.expense}
        balance={monthlySummary.balance}
      />

      {/* Daily Summaries */}
      <div className="px-4 pb-4 mt-4">
        <div className="text-sm text-gray-700 mb-2">
          Ringkasan Per Hari ({monthlySummary.dailySummaries.length} hari)
        </div>

        <div className="space-y-2">
          {monthlySummary.dailySummaries.map((daily) => {
            const isExpanded = expandedDate === daily.date;

            return (
              <div
                key={daily.date}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedDate(isExpanded ? null : daily.date)}
                  className="w-full p-3 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="text-sm text-gray-900">
                      {format(parseISO(daily.date), 'EEEE, d MMMM', { locale: id })}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-sm text-gray-500">
                        {daily.transactions.length} transaksi
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div className="text-gray-600">Pemasukan</div>
                      <div className="text-green-600 tabular-nums">
                        {formatCurrency(daily.income)}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-600">Pengeluaran</div>
                      <div className="text-red-600 tabular-nums">
                        {formatCurrency(daily.expense)}
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-600">Sisa</div>
                      <div className="text-blue-600 tabular-nums">
                        {formatCurrency(daily.balance)}
                      </div>
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-gray-100 bg-gray-50">
                    {daily.transactions.map((transaction) => {
                      const isIncome = transaction.type === 'income';

                      return (
                        <div
                          key={transaction.id}
                          className="p-3 border-b border-gray-100 last:border-0 hover:bg-white transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="text-sm text-gray-900">
                                {transaction.category}
                              </div>
                              {transaction.note && (
                                <div className="text-xs text-gray-500 mt-1 truncate">
                                  {transaction.note}
                                </div>
                              )}
                            </div>
                            <div
                              className={`text-sm tabular-nums ${
                                isIncome ? 'text-green-600' : 'text-red-600'
                              }`}
                            >
                              {isIncome ? '+' : '-'} {formatCurrency(transaction.amount)}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {monthlySummary.dailySummaries.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p>Tidak ada transaksi bulan ini</p>
          </div>
        )}
      </div>
    </div>
  );
}
