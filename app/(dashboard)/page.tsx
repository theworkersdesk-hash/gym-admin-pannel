'use client';
import { useEffect, useState } from 'react';
import StatsCard from '../../components/StatsCard';
import { Charts } from '../../components/Charts';
import { api } from '../../lib/api';
import { Users, Dumbbell, QrCode, Banknote, TrendingUp } from 'lucide-react';

interface Stats {
  totalUsers: number;
  totalGyms: number;
  totalScansToday: number;
  pendingPayouts: number;
  totalRevenue: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats').then(res => {
      setStats(res.data.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
        <p className="text-gray-500 text-sm mt-1">Platform metrics at a glance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        <StatsCard icon={<Users className="w-5 h-5" />} label="Total Users" value={stats?.totalUsers || 0} color="primary" />
        <StatsCard icon={<Dumbbell className="w-5 h-5" />} label="Active Gyms" value={stats?.totalGyms || 0} color="secondary" />
        <StatsCard icon={<QrCode className="w-5 h-5" />} label="Scans Today" value={stats?.totalScansToday || 0} color="blue" />
        <StatsCard icon={<Banknote className="w-5 h-5" />} label="Pending Payouts" value={stats?.pendingPayouts || 0} color="amber" />
        <StatsCard icon={<TrendingUp className="w-5 h-5" />} label="Revenue" value={`₹${stats?.totalRevenue || 0}`} color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Scans This Week</h3>
          <Charts type="bar" />
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Revenue Trend</h3>
          <Charts type="line" />
        </div>
      </div>
    </div>
  );
}
