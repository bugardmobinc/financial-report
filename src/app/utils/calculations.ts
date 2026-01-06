import { Transaction, DailySummary, MonthlySummary } from '../types';
import { format, startOfDay, startOfMonth, isSameDay, isSameMonth, parseISO } from 'date-fns';

export const calculateTotals = (transactions: Transaction[]) => {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(transaction => {
    if (transaction.type === 'income') {
      totalIncome += transaction.amount;
    } else {
      totalExpense += transaction.amount;
    }
  });

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
};

export const getDailySummary = (transactions: Transaction[], date: Date): DailySummary => {
  const dayTransactions = transactions.filter(t =>
    isSameDay(parseISO(t.date), date)
  );

  const { totalIncome, totalExpense, balance } = calculateTotals(dayTransactions);

  return {
    date: format(date, 'yyyy-MM-dd'),
    income: totalIncome,
    expense: totalExpense,
    balance,
    transactions: dayTransactions,
  };
};

export const getMonthlySummary = (transactions: Transaction[], date: Date): MonthlySummary => {
  const monthTransactions = transactions.filter(t =>
    isSameMonth(parseISO(t.date), date)
  );

  const { totalIncome, totalExpense, balance } = calculateTotals(monthTransactions);

  // Group by day
  const dailyMap = new Map<string, Transaction[]>();
  monthTransactions.forEach(t => {
    const dayKey = format(parseISO(t.date), 'yyyy-MM-dd');
    if (!dailyMap.has(dayKey)) {
      dailyMap.set(dayKey, []);
    }
    dailyMap.get(dayKey)!.push(t);
  });

  const dailySummaries: DailySummary[] = Array.from(dailyMap.entries())
    .map(([dateStr, dayTransactions]) => {
      const { totalIncome, totalExpense, balance } = calculateTotals(dayTransactions);
      return {
        date: dateStr,
        income: totalIncome,
        expense: totalExpense,
        balance,
        transactions: dayTransactions,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date)); // Sort by date descending

  return {
    month: format(date, 'yyyy-MM'),
    income: totalIncome,
    expense: totalExpense,
    balance,
    dailySummaries,
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};
