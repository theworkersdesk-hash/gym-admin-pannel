import { create } from "zustand";

interface SidebarState {
  isOpen: boolean;
  isMobileOpen: boolean;
  toggle: () => void;
  toggleMobile: () => void;
  closeMobile: () => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
  isOpen: true,
  isMobileOpen: false,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
  toggleMobile: () => set((state) => ({ isMobileOpen: !state.isMobileOpen })),
  closeMobile: () => set({ isMobileOpen: false }),
}));

interface ConfirmDialogState {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  variant: "default" | "danger";
  onConfirm: (() => void) | null;
  open: (opts: {
    title: string;
    message: string;
    confirmLabel?: string;
    variant?: "default" | "danger";
    onConfirm: () => void;
  }) => void;
  close: () => void;
}

export const useConfirmDialog = create<ConfirmDialogState>((set) => ({
  isOpen: false,
  title: "",
  message: "",
  confirmLabel: "Confirm",
  variant: "default",
  onConfirm: null,
  open: (opts) =>
    set({
      isOpen: true,
      title: opts.title,
      message: opts.message,
      confirmLabel: opts.confirmLabel || "Confirm",
      variant: opts.variant || "default",
      onConfirm: opts.onConfirm,
    }),
  close: () =>
    set({
      isOpen: false,
      title: "",
      message: "",
      onConfirm: null,
    }),
}));

interface NotificationState {
  notifications: Array<{
    id: string;
    type: "success" | "error" | "info" | "warning";
    message: string;
  }>;
  add: (type: "success" | "error" | "info" | "warning", message: string) => void;
  remove: (id: string) => void;
}

export const useNotifications = create<NotificationState>((set) => ({
  notifications: [],
  add: (type, message) => {
    const id = crypto.randomUUID();
    set((state) => ({
      notifications: [...state.notifications, { id, type, message }],
    }));
    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== id),
      }));
    }, 5000);
  },
  remove: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}));
