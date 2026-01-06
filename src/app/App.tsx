import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { TransactionChart } from './components/TransactionChart';
import { TransactionList } from './components/TransactionList';
import { TransactionForm } from './components/TransactionForm';
import { FAB } from './components/FAB';
import { BottomNav } from './components/BottomNav';
import { DailyReport } from './components/DailyReport';
import { MonthlyReport } from './components/MonthlyReport';
import { Transaction } from './types';
import { getTransactions, addTransaction, updateTransaction } from './utils/storage';
import { calculateTotals } from './utils/calculations';

type View = 'dashboard' | 'daily' | 'monthly';

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | undefined>();
  const [currentView, setCurrentView] = useState<View>('dashboard');

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = () => {
    const data = getTransactions();
    setTransactions(data);
  };

  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transaction);
      setEditingTransaction(undefined);
    } else {
      addTransaction(transaction);
    }
    loadTransactions();
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTransaction(undefined);
  };

  const { totalIncome, totalExpense, balance } = calculateTotals(transactions);

  if (currentView === 'daily') {
    return (
      <>
        <DailyReport
          onBack={() => setCurrentView('dashboard')}
          onEditTransaction={handleEditTransaction}
        />
        <BottomNav currentView={currentView} onNavigate={setCurrentView} />
      </>
    );
  }

  if (currentView === 'monthly') {
    return (
      <>
        <MonthlyReport
          onBack={() => setCurrentView('dashboard')}
          onEditTransaction={handleEditTransaction}
        />
        <BottomNav currentView={currentView} onNavigate={setCurrentView} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <Header title="Financial Report" />

      <SummaryCards
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        balance={balance}
      />

      <TransactionChart totalIncome={totalIncome} totalExpense={totalExpense} />

      <TransactionList transactions={transactions} onEdit={handleEditTransaction} />

      <FAB onClick={() => setIsFormOpen(true)} />

      <TransactionForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleAddTransaction}
        initialData={editingTransaction}
      />

      <BottomNav currentView={currentView} onNavigate={setCurrentView} />
    </div>
  );
}
