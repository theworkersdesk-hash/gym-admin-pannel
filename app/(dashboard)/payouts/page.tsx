'use client';
import { useEffect, useState } from 'react';
import DataTable from '../../../components/DataTable';
import StatusBadge from '../../../components/StatusBadge';
import { api } from '../../../lib/api';

export default function PayoutsPage() {
  const [payouts, setPayouts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('pending');
  const [loading, setLoading] = useState(true);

  const fetchPayouts = () => {
    setLoading(true);
    api.get(`/admin/payouts?status=${status}&page=${page}&limit=20`).then(res => {
      setPayouts(res.data.data);
      setTotal(res.data.pagination?.total || 0);
    }).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchPayouts(); }, [page, status]);

  const updatePayout = async (id: string, newStatus: string, paymentRef?: string) => {
    await api.put(`/admin/payouts/${id}`, { status: newStatus, payment_ref: paymentRef });
    fetchPayouts();
  };

  const columns = [
    { key: 'date', label: 'Date', render: (p: any) => new Date(p.createdAt).toLocaleDateString() },
    { key: 'user', label: 'User', render: (p: any) => p.user?.name || p.user?.phone || 'N/A' },
    { key: 'type', label: 'Type', render: (p: any) => <StatusBadge status={p.type} /> },
    { key: 'amount', label: 'Amount', render: (p: any) => `₹${p.amount}` },
    { key: 'fee', label: 'Fee', render: (p: any) => `₹${p.feeDeducted}` },
    { key: 'net', label: 'Net Amount', render: (p: any) => <span className="font-semibold">₹{p.netAmount}</span> },
    { key: 'bank', label: 'Bank', render: (p: any) => p.bankAccount?.bankName || '-' },
    { key: 'status', label: 'Status', render: (p: any) => <StatusBadge status={p.status} /> },
    { key: 'actions', label: '', render: (p: any) => p.status === 'pending' ? (
      <div className="flex gap-2">
        <button onClick={() => {
          const ref = prompt('Enter payment reference:');
          if (ref) updatePayout(p.id, 'completed', ref);
        }} className="text-xs px-3 py-1.5 bg-green-50 text-green-600 rounded-lg font-medium hover:bg-green-100">
          Approve
        </button>
        <button onClick={() => updatePayout(p.id, 'failed')} className="text-xs px-3 py-1.5 bg-red-50 text-red-500 rounded-lg font-medium hover:bg-red-100">
          Reject
        </button>
      </div>
    ) : null },
  ];

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Payouts</h1><p className="text-gray-500 text-sm mt-1">Manage payout and withdrawal requests</p></div>
      <div className="flex gap-2">
        {['pending', 'processing', 'completed', 'failed'].map(s => (
          <button key={s} onClick={() => { setStatus(s); setPage(1); }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${status === s ? 'bg-primary text-white' : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'}`}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>
      <DataTable columns={columns} data={payouts} total={total} page={page} onPageChange={setPage} loading={loading} />
    </div>
  );
}
