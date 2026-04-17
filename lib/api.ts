import axios from "axios";
import { getSession } from "next-auth/react";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config) => {
  const session = await getSession();
  if (session?.accessToken) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface StatsResponse {
  totalUsers: number;
  totalGyms: number;
  scansToday: number;
  scansThisWeek: number;
  scansThisMonth: number;
  revenue: number;
  pendingPayouts: number;
  revenueChart: { date: string; amount: number }[];
  scanChart: { date: string; count: number }[];
  userGrowthChart: { date: string; customers: number; gymOwners: number }[];
}

export interface User {
  id: string;
  phone: string;
  name: string;
  email: string;
  role: "customer" | "gym_owner" | "admin" | "super_admin";
  is_verified: boolean;
  is_active: boolean;
  created_at: string;
  wallet?: { balance: number; total_earned: number; total_spent: number };
}

export interface Gym {
  id: string;
  owner_id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  daily_fee: number;
  cover_image_url: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  owner?: User;
  scan_count?: number;
}

export interface KycRecord {
  id: string;
  user_id: string;
  pan_number: string;
  pan_name: string;
  pan_doc_url: string;
  aadhaar_number: string;
  aadhaar_name: string;
  aadhaar_doc_url: string;
  selfie_url: string;
  status: "not_submitted" | "pending_review" | "approved" | "rejected";
  rejection_reason: string | null;
  reviewed_by: string | null;
  submitted_at: string;
  reviewed_at: string | null;
  user?: User;
}

export interface WalletTransaction {
  id: string;
  wallet_id: string;
  type: "credit" | "debit";
  category: "recharge" | "gym_scan" | "service_fee" | "payout" | "refund" | "withdrawal";
  amount: number;
  balance_before: number;
  balance_after: number;
  reference_id: string;
  description: string;
  created_at: string;
  user?: User;
}

export interface PayoutRequest {
  id: string;
  user_id: string;
  type: "gym_owner_payout" | "customer_withdrawal";
  amount: number;
  fee_deducted: number;
  net_amount: number;
  status: "pending" | "processing" | "completed" | "failed";
  payment_ref: string | null;
  created_at: string;
  processed_at: string | null;
  user?: User;
  bank_account?: {
    account_holder: string;
    account_number: string;
    ifsc_code: string;
    bank_name: string;
  };
}

export interface SystemConfig {
  service_fee: number;
  withdrawal_fee: number;
  min_withdrawal: number;
  daily_scan_limit: number;
  weekly_payout_day: string;
}

export const adminApi = {
  getStats: () => api.get<StatsResponse>("/admin/stats"),

  getUsers: (params: { role?: string; search?: string; page?: number; limit?: number }) =>
    api.get<PaginatedResponse<User>>("/admin/users", { params }),

  updateUserStatus: (userId: string, isActive: boolean) =>
    api.put(`/admin/users/${userId}/status`, { is_active: isActive }),

  getGyms: (params: { status?: string; search?: string; page?: number; limit?: number }) =>
    api.get<PaginatedResponse<Gym>>("/admin/gyms", { params }),

  verifyGym: (gymId: string) => api.put(`/admin/gyms/${gymId}/verify`),

  updateGymStatus: (gymId: string, isActive: boolean) =>
    api.put(`/admin/gyms/${gymId}/status`, { is_active: isActive }),

  getKycRecords: (params: { status?: string; page?: number; limit?: number }) =>
    api.get<PaginatedResponse<KycRecord>>("/admin/kyc", { params }),

  approveKyc: (kycId: string) => api.put(`/admin/kyc/${kycId}/approve`),

  rejectKyc: (kycId: string, reason: string) =>
    api.put(`/admin/kyc/${kycId}/reject`, { rejection_reason: reason }),

  getTransactions: (params: {
    type?: string;
    category?: string;
    from?: string;
    to?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) => api.get<PaginatedResponse<WalletTransaction>>("/admin/transactions", { params }),

  exportTransactions: (params: { type?: string; category?: string; from?: string; to?: string }) =>
    api.get("/admin/transactions/export", { params, responseType: "blob" }),

  getPayouts: (params: { status?: string; page?: number; limit?: number }) =>
    api.get<PaginatedResponse<PayoutRequest>>("/admin/payouts", { params }),

  updatePayout: (payoutId: string, data: { status: string; payment_ref?: string }) =>
    api.put(`/admin/payouts/${payoutId}`, data),

  getConfig: () => api.get<SystemConfig>("/admin/config"),

  updateConfig: (data: Partial<SystemConfig>) => api.put("/admin/config", data),

  getAdmins: (params: { page?: number; limit?: number }) =>
    api.get<PaginatedResponse<User>>("/admin/admins", { params }),

  createAdmin: (data: { phone: string; name: string; role: string }) =>
    api.post("/admin/admins", data),

  updateAdminRole: (id: string, role: string) =>
    api.put(`/admin/admins/${id}/role`, { role }),

  removeAdmin: (id: string) => api.delete(`/admin/admins/${id}`),
};

export { api };
export default api;
