'use client';
import { useState } from 'react';
import StatusBadge from './StatusBadge';

interface KycRecord {
  id: string;
  user: { name: string; phone: string };
  panNumber: string;
  panName: string;
  panDocUrl?: string;
  aadhaarName: string;
  aadhaarDocUrl?: string;
  selfieUrl?: string;
  submittedAt: string;
}

export default function KycReviewCard({ record, onApprove, onReject }: {
  record: KycRecord;
  onApprove: (id: string) => void;
  onReject: (id: string, reason: string) => void;
}) {
  const [rejectReason, setRejectReason] = useState('');
  const [showReject, setShowReject] = useState(false);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  return (
    <>
      <div className="bg-white rounded-2xl p-6 border border-gray-100 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">{record.user.name}</h3>
            <p className="text-sm text-gray-500">{record.user.phone}</p>
          </div>
          <p className="text-xs text-gray-400">Submitted {new Date(record.submittedAt).toLocaleDateString()}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* PAN */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-500 uppercase">PAN Card</p>
            <p className="text-sm font-mono">{record.panNumber}</p>
            <p className="text-sm text-gray-600">{record.panName}</p>
            {record.panDocUrl && (
              <div className="h-32 bg-gray-50 rounded-lg overflow-hidden cursor-pointer hover:ring-2 ring-primary" onClick={() => setZoomImage(record.panDocUrl!)}>
                <img src={record.panDocUrl} alt="PAN" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Aadhaar */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-500 uppercase">Aadhaar Card</p>
            <p className="text-sm text-gray-600">{record.aadhaarName}</p>
            {record.aadhaarDocUrl && (
              <div className="h-32 bg-gray-50 rounded-lg overflow-hidden cursor-pointer hover:ring-2 ring-primary" onClick={() => setZoomImage(record.aadhaarDocUrl!)}>
                <img src={record.aadhaarDocUrl} alt="Aadhaar" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Selfie */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-500 uppercase">Selfie</p>
            {record.selfieUrl && (
              <div className="h-32 bg-gray-50 rounded-lg overflow-hidden cursor-pointer hover:ring-2 ring-primary" onClick={() => setZoomImage(record.selfieUrl!)}>
                <img src={record.selfieUrl} alt="Selfie" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button onClick={() => onApprove(record.id)} className="flex-1 py-2.5 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors">
            Approve
          </button>
          <button onClick={() => setShowReject(!showReject)} className="flex-1 py-2.5 bg-red-50 text-red-500 rounded-xl font-medium hover:bg-red-100 transition-colors">
            Reject
          </button>
        </div>

        {showReject && (
          <div className="space-y-3 pt-2">
            <select className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm" onChange={(e) => setRejectReason(e.target.value)}>
              <option value="">Select reason...</option>
              <option value="Blurry document">Blurry document</option>
              <option value="Name mismatch">Name mismatch</option>
              <option value="Invalid PAN number">Invalid PAN number</option>
              <option value="Invalid Aadhaar">Invalid Aadhaar</option>
              <option value="Selfie doesn't match">Selfie doesn't match</option>
            </select>
            <textarea className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm resize-none" rows={2} placeholder="Additional details..." value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} />
            <button onClick={() => { if (rejectReason) onReject(record.id, rejectReason); }} disabled={!rejectReason}
              className="w-full py-2.5 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 disabled:opacity-50 transition-colors">
              Confirm Rejection
            </button>
          </div>
        )}
      </div>

      {/* Zoom Modal */}
      {zoomImage && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={() => setZoomImage(null)}>
          <img src={zoomImage} alt="Zoomed" className="max-w-full max-h-full rounded-xl" />
        </div>
      )}
    </>
  );
}
