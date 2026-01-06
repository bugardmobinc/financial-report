export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string; // ISO date string
  type: TransactionType;
  category: string;
  amount: number;
  note?: string;
}

export interface DailySummary {
  date: string;
  income: number;
  expense: number;
  balance: number;
  transactions: Transaction[];
}

export interface MonthlySummary {
  month: string; // YYYY-MM
  income: number;
  expense: number;
  balance: number;
  dailySummaries: DailySummary[];
}
