'use client';
import { useEffect, useState } from 'react';
import { api } from '../../../lib/api';
import { Save } from 'lucide-react';

const configFields = [
  { key: 'service_fee', label: 'Service Fee (per scan, each side)', suffix: 'coins', description: 'Deducted from both customer and gym owner per scan' },
  { key: 'withdrawal_fee', label: 'Customer Withdrawal Fee', suffix: 'coins', description: 'Fee charged when customers withdraw coins to bank' },
  { key: 'min_withdrawal', label: 'Minimum Withdrawal Amount', suffix: 'coins', description: 'Minimum balance required for customer withdrawal' },
  { key: 'daily_scan_limit', label: 'Daily Scan Limit', suffix: 'gyms/day', description: 'Maximum number of gyms a customer can scan per day' },
  { key: 'weekly_payout_day', label: 'Weekly Payout Day', suffix: '', description: 'Day of the week for automatic gym owner payout processing', isSelect: true, options: ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] },
];

export default function SettingsPage() {
  const [config, setConfig] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);

  useEffect(() => {
    api.get('/admin/config').then(res => setConfig(res.data.data || {})).catch(() => {});
  }, []);

  const saveConfig = async (key: string) => {
    setSaving(key);
    try {
      await api.put('/admin/config', { key, value: config[key] });
      setSaved(key);
      setTimeout(() => setSaved(null), 2000);
    } catch {}
    setSaving(null);
  };

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-gray-900">System Settings</h1><p className="text-gray-500 text-sm mt-1">Configure platform parameters (Super Admin only)</p></div>
      <div className="space-y-4 max-w-2xl">
        {configFields.map(field => (
          <div key={field.key} className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <label className="text-sm font-semibold text-gray-900">{field.label}</label>
                <p className="text-xs text-gray-400 mt-0.5">{field.description}</p>
                <div className="mt-3 flex items-center gap-3">
                  {field.isSelect ? (
                    <select value={config[field.key] || ''} onChange={(e) => setConfig({ ...config, [field.key]: e.target.value })}
                      className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20">
                      {field.options?.map(o => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
                    </select>
                  ) : (
                    <div className="flex items-center">
                      <input type="number" value={config[field.key] || ''} onChange={(e) => setConfig({ ...config, [field.key]: e.target.value })}
                        className="w-32 px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 font-mono" />
                      {field.suffix && <span className="ml-2 text-sm text-gray-400">{field.suffix}</span>}
                    </div>
                  )}
                </div>
              </div>
              <button onClick={() => saveConfig(field.key)} disabled={saving === field.key}
                className="mt-6 flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors">
                <Save className="w-4 h-4" />
                {saving === field.key ? 'Saving...' : saved === field.key ? 'Saved!' : 'Save'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
