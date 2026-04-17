'use client';
import { useEffect, useState } from 'react';
import DataTable from '../../../components/DataTable';
import StatusBadge from '../../../components/StatusBadge';
import { api } from '../../../lib/api';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [role, setRole] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: '20', ...(role && { role }), ...(search && { search }) });
    api.get(`/admin/users?${params}`).then(res => {
      setUsers(res.data.data);
      setTotal(res.data.pagination?.total || 0);
    }).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, [page, role]);

  const toggleStatus = async (id: string, isActive: boolean) => {
    await api.put(`/admin/users/${id}/status`, { is_active: !isActive });
    fetchUsers();
  };

  const columns = [
    { key: 'name', label: 'Name', render: (u: any) => u.name || 'N/A' },
    { key: 'phone', label: 'Phone' },
    { key: 'role', label: 'Role', render: (u: any) => <StatusBadge status={u.role} /> },
    { key: 'wallet', label: 'Balance', render: (u: any) => `₹${u.wallet?.balance || 0}` },
    { key: 'isActive', label: 'Status', render: (u: any) => <StatusBadge status={u.isActive ? 'active' : 'suspended'} /> },
    { key: 'actions', label: '', render: (u: any) => (
      <button onClick={() => toggleStatus(u.id, u.isActive)} className={`text-xs px-3 py-1.5 rounded-lg font-medium ${u.isActive ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-green-50 text-green-500 hover:bg-green-100'}`}>
        {u.isActive ? 'Suspend' : 'Activate'}
      </button>
    )},
  ];

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">Users</h1><p className="text-gray-500 text-sm mt-1">Manage platform users</p></div>
      <div className="flex flex-col sm:flex-row gap-3">
        <input type="text" placeholder="Search by name, phone, email..." value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && fetchUsers()}
          className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
        <select value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none">
          <option value="">All Roles</option>
          <option value="customer">Customer</option>
          <option value="gym_owner">Gym Owner</option>
        </select>
      </div>
      <DataTable columns={columns} data={users} total={total} page={page} onPageChange={setPage} loading={loading} />
    </div>
  );
}
