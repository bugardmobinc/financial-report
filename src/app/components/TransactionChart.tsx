import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface TransactionChartProps {
  totalIncome: number;
  totalExpense: number;
}

export function TransactionChart({ totalIncome, totalExpense }: TransactionChartProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const data = [
    { name: 'Pemasukan', value: totalIncome },
    { name: 'Pengeluaran', value: totalExpense },
  ];

  const COLORS = ['#10b981', '#ef4444'];

  if (!isExpanded) {
    return (
      <div className="px-4 py-2">
        <button
          onClick={() => setIsExpanded(true)}
          className="w-full flex items-center justify-between py-2 text-sm text-gray-700 hover:text-gray-900"
        >
          <span>Lihat Grafik</span>
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 py-2">
      <button
        onClick={() => setIsExpanded(false)}
        className="w-full flex items-center justify-between py-2 text-sm text-gray-700 hover:text-gray-900 mb-2"
      >
        <span>Sembunyikan Grafik</span>
        <ChevronUp className="w-4 h-4" />
      </button>
      
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={60}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
