'use client';
import { useEffect, useState } from 'react';
import DataTable from '../../../components/DataTable';
import StatusBadge from '../../../components/StatusBadge';
import { api } from '../../../lib/api';
import { Download } from 'lucide-react';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [type, setType] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchTransactions = () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: '20', ...(type && { type }), ...(from && { from }), ...(to && { to }) });
    api.get(`/admin/transactions?${params}`).then(res => {
      setTransactions(res.data.data);
      setTotal(res.data.pagination?.total || 0);
    }).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchTransactions(); }, [page, type]);

  const exportCsv = () => {
    const headers = ['Date', 'User', 'Type', 'Category', 'Amount', 'Balance After'];
    const rows = transactions.map((t: any) => [
      new Date(t.createdAt).toLocaleString(), t.wallet?.user?.name || 'N/A', t.type, t.category, t.amount, t.balanceAfter,
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const columns = [
    { key: 'date', label: 'Date', render: (t: any) => new Date(t.createdAt).toLocaleString() },
    { key: 'user', label: 'User', render: (t: any) => t.wallet?.user?.name || t.wallet?.user?.phone || 'N/A' },
    { key: 'type', label: 'Type', render: (t: any) => <StatusBadge status={t.type} /> },
    { key: 'category', label: 'Category', render: (t: any) => t.category.replace('_', ' ') },
    { key: 'amount', label: 'Amount', render: (t: any) => <span className={t.type === 'credit' ? 'text-green-600 font-semibold' : 'text-red-500 font-semibold'}>{t.type === 'credit' ? '+' : '-'}₹{t.amount}</span> },
    { key: 'balanceAfter', label: 'Balance', render: (t: any) => `₹${t.balanceAfter}` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-gray-900">Transactions</h1><p className="text-gray-500 text-sm mt-1">All platform wallet transactions</p></div>
        <button onClick={exportCsv} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <select value={type} onChange={(e) => { setType(e.target.value); setPage(1); }} className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none">
          <option value="">All Types</option>
          <option value="recharge">Recharge</option>
          <option value="gym_scan">Gym Scan</option>
          <option value="service_fee">Service Fee</option>
          <option value="withdrawal">Withdrawal</option>
          <option value="payout">Payout</option>
        </select>
        <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none" />
        <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none" />
        <button onClick={() => fetchTransactions()} className="px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90">Filter</button>
      </div>
      <DataTable columns={columns} data={transactions} total={total} page={page} onPageChange={setPage} loading={loading} />
    </div>
  );
}
