'use client';
import { useEffect, useState } from 'react';
import DataTable from '../../../components/DataTable';
import StatusBadge from '../../../components/StatusBadge';
import { api } from '../../../lib/api';
import { UserPlus, X, Trash2, Shield } from 'lucide-react';

interface Admin {
  id: string;
  name: string;
  phone: string;
  role: 'admin' | 'super_admin';
  is_active: boolean;
  created_at: string;
}

export default function AdminsPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newAdmin, setNewAdmin] = useState({ phone: '', name: '', role: 'admin' });

  const fetchAdmins = () => {
    setLoading(true);
    api.get(`/admin/admins?page=${page}&limit=20`)
      .then(res => {
        setAdmins(res.data.data);
        setTotal(res.data.pagination?.total || 0);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAdmins(); }, [page]);

  const createAdmin = async () => {
    if (!newAdmin.phone || !newAdmin.name) return;
    setCreating(true);
    try {
      await api.post('/admin/admins', newAdmin);
      setShowCreate(false);
      setNewAdmin({ phone: '', name: '', role: 'admin' });
      fetchAdmins();
    } catch {}
    setCreating(false);
  };

  const updateRole = async (id: string, role: string) => {
    const newRole = role === 'admin' ? 'super_admin' : 'admin';
    if (!confirm(`Change role to ${newRole.replace('_', ' ')}?`)) return;
    await api.put(`/admin/admins/${id}/role`, { role: newRole });
    fetchAdmins();
  };

  const removeAdmin = async (id: string, name: string) => {
    if (!confirm(`Remove admin "${name}"? This action cannot be undone.`)) return;
    await api.delete(`/admin/admins/${id}`);
    fetchAdmins();
  };

  const columns = [
    { key: 'name', label: 'Name', render: (a: any) => (
      <span className="font-medium text-gray-900">{a.name || 'N/A'}</span>
    )},
    { key: 'phone', label: 'Phone' },
    { key: 'role', label: 'Role', render: (a: any) => (
      <StatusBadge status={a.role} variant={a.role === 'super_admin' ? 'primary' : 'info'} />
    )},
    { key: 'status', label: 'Status', render: (a: any) => (
      <StatusBadge status={a.is_active || a.isActive ? 'active' : 'inactive'} />
    )},
    { key: 'created_at', label: 'Created', render: (a: any) => {
      const date = a.created_at || a.createdAt;
      return date ? new Date(date).toLocaleDateString() : '-';
    }},
    { key: 'actions', label: '', render: (a: any) => (
      <div className="flex gap-2">
        <button
          onClick={() => updateRole(a.id, a.role)}
          title={`Switch to ${a.role === 'admin' ? 'Super Admin' : 'Admin'}`}
          className="text-xs px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg font-medium hover:bg-blue-100 flex items-center gap-1"
        >
          <Shield className="w-3.5 h-3.5" />
          {a.role === 'admin' ? 'Promote' : 'Demote'}
        </button>
        <button
          onClick={() => removeAdmin(a.id, a.name)}
          className="text-xs px-3 py-1.5 bg-red-50 text-red-500 rounded-lg font-medium hover:bg-red-100 flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Remove
        </button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admins</h1>
          <p className="text-gray-500 text-sm mt-1">Manage admin accounts (Super Admin only)</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          Create Admin
        </button>
      </div>

      <DataTable columns={columns} data={admins} total={total} page={page} onPageChange={setPage} loading={loading} emptyMessage="No admins found" />

      {/* Create Admin Dialog */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4" onClick={() => setShowCreate(false)}>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Create Admin</h2>
              <button onClick={() => setShowCreate(false)} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                <input
                  type="text"
                  placeholder="+91XXXXXXXXXX"
                  value={newAdmin.phone}
                  onChange={(e) => setNewAdmin({ ...newAdmin, phone: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
                <select
                  value={newAdmin.role}
                  onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="admin">Admin</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 p-6 border-t border-gray-100">
              <button
                onClick={() => setShowCreate(false)}
                className="px-4 py-2.5 text-sm font-medium text-gray-500 hover:bg-gray-50 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={createAdmin}
                disabled={creating || !newAdmin.phone || !newAdmin.name}
                className="px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
              >
                {creating ? 'Creating...' : 'Create Admin'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
