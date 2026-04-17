'use client';
import { useEffect, useState } from 'react';
import KycReviewCard from '../../../components/KycReviewCard';
import { api } from '../../../lib/api';

export default function KycPage() {
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending_review');

  const fetchKyc = () => {
    setLoading(true);
    const endpoint = filter === 'pending_review' ? '/kyc/pending' : `/admin/kyc?status=${filter}`;
    api.get(endpoint).then(res => {
      setRecords(res.data.data || []);
    }).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchKyc(); }, [filter]);

  const handleApprove = async (id: string) => {
    await api.put(`/kyc/${id}/review`, { status: 'approved' });
    fetchKyc();
  };

  const handleReject = async (id: string, reason: string) => {
    await api.put(`/kyc/${id}/review`, { status: 'rejected', rejectionReason: reason });
    fetchKyc();
  };

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">KYC Review</h1><p className="text-gray-500 text-sm mt-1">Review gym owner identity verification</p></div>
      <div className="flex gap-2">
        {['pending_review', 'approved', 'rejected'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${filter === s ? 'bg-primary text-white' : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'}`}>
            {s.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="flex items-center justify-center h-40"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>
      ) : records.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
          <p className="text-gray-400 text-lg">No {filter.replace('_', ' ')} KYC records</p>
        </div>
      ) : (
        <div className="space-y-4">
          {records.map(r => <KycReviewCard key={r.id} record={r} onApprove={handleApprove} onReject={handleReject} />)}
        </div>
      )}
    </div>
  );
}
