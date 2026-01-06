import { formatCurrency } from '../utils/calculations';

interface SummaryCardsProps {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export function SummaryCards({ totalIncome, totalExpense, balance }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 p-4">
      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
        <div className="text-xs text-green-700 mb-1">Pemasukan</div>
        <div className="text-lg text-green-900 tabular-nums">
          {formatCurrency(totalIncome)}
        </div>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
        <div className="text-xs text-red-700 mb-1">Pengeluaran</div>
        <div className="text-lg text-red-900 tabular-nums">
          {formatCurrency(totalExpense)}
        </div>
      </div>

      <div className="col-span-2 bg-blue-50 border border-blue-200 rounded-lg p-3">
        <div className="text-xs text-blue-700 mb-1">Sisa Pendapatan</div>
        <div className="text-2xl text-blue-900 tabular-nums">
          {formatCurrency(balance)}
        </div>
      </div>
    </div>
  );
}
