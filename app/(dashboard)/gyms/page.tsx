'use client';
import { useEffect, useState } from 'react';
import DataTable from '../../../components/DataTable';
import StatusBadge from '../../../components/StatusBadge';
import { api } from '../../../lib/api';

export default function GymsPage() {
  const [gyms, setGyms] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchGyms = () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: '20', ...(status && { status }) });
    api.get(`/admin/gyms?${params}`).then(res => {
      setGyms(res.data.data);
      setTotal(res.data.pagination?.total || 0);
    }).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchGyms(); }, [page, status]);

  const verifyGym = async (id: string) => { await api.put(`/admin/gyms/${id}/verify`); fetchGyms(); };
  const toggleGym = async (id: string, isActive: boolean) => { await api.put(`/admin/gyms/${id}/status`, { is_active: !isActive }); fetchGyms(); };

  const columns = [
    { key: 'name', label: 'Gym Name' },
    { key: 'owner', label: 'Owner', render: (g: any) => g.owner?.name || 'N/A' },
    { key: 'city', label: 'City', render: (g: any) => g.city || '-' },
    { key: 'dailyFee', label: 'Daily Fee', render: (g: any) => `₹${g.dailyFee}` },
    { key: 'status', label: 'Status', render: (g: any) => <StatusBadge status={g.isVerified ? (g.isActive ? 'active' : 'suspended') : 'pending'} /> },
    { key: 'actions', label: '', render: (g: any) => (
      <div className="flex gap-2">
        {!g.isVerified && <button onClick={() => verifyGym(g.id)} className="text-xs px-3 py-1.5 bg-green-50 text-green-600 rounded-lg font-medium hover:bg-green-100">Verify</button>}
        <button onClick={() => toggleGym(g.id, g.isActive)} className={`text-xs px-3 py-1.5 rounded-lg font-medium ${g.isActive ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-green-50 text-green-500 hover:bg-green-100'}`}>
          {g.isActive ? 'Suspend' : 'Activate'}
        </button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Gyms</h1><p className="text-gray-500 text-sm mt-1">Manage registered gyms</p></div>
      <div className="flex gap-3">
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none">
          <option value="">All Status</option>
          <option value="pending">Pending Verification</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
        </select>
      </div>
      <DataTable columns={columns} data={gyms} total={total} page={page} onPageChange={setPage} loading={loading} />
    </div>
  );
}
