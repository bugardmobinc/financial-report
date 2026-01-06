import { useState } from 'react';
import { Transaction } from '../types';
import { formatCurrency } from '../utils/calculations';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit?: (transaction: Transaction) => void;
}

export function TransactionList({ transactions, onEdit }: TransactionListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (transactions.length === 0) {
    return (
      <div className="px-4 py-12 text-center text-gray-500">
        <p>Belum ada transaksi</p>
      </div>
    );
  }

  return (
    <div className="px-4 pb-20">
      <div className="text-xs text-gray-600 mb-2">Transaksi Terbaru</div>
      <div className="space-y-2">
        {transactions.map((transaction) => {
          const isExpanded = expandedId === transaction.id;
          const isIncome = transaction.type === 'income';

          return (
            <div
              key={transaction.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : transaction.id)}
                className="w-full p-3 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-gray-500 mb-1">
                      {format(parseISO(transaction.date), 'd MMMM yyyy', { locale: id })}
                    </div>
                    <div className="text-sm text-gray-900">
                      {transaction.category}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className={`text-sm tabular-nums ${
                        isIncome ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      {isIncome ? '+' : '-'} {formatCurrency(transaction.amount)}
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    )}
                  </div>
                </div>
              </button>

              {isExpanded && (
                <div className="px-3 pb-3 pt-1 border-t border-gray-100 bg-gray-50 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Jenis</span>
                    <span className="text-gray-900">
                      {isIncome ? 'Pemasukan' : 'Pengeluaran'}
                    </span>
                  </div>
                  {transaction.note && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Catatan</span>
                      <span className="text-gray-900 text-right max-w-[60%]">
                        {transaction.note}
                      </span>
                    </div>
                  )}
                  {onEdit && (
                    <button
                      onClick={() => onEdit(transaction)}
                      className="w-full mt-2 py-1.5 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors"
                    >
                      Edit Transaksi
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
