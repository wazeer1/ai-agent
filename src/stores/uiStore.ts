import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface UIState {
  sidebarOpen: boolean;
  modalOpen: boolean;
  currentModal: string | null;
  notifications: Array<{
    id: string;
    title: string;
    message: string;
    type: "success" | "error" | "warning" | "info";
    timestamp: Date;
  }>;

  isMobile: boolean;

  // Actions
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
  addNotification: (
    notification: Omit<UIState["notifications"][number], "id" | "timestamp">
  ) => void;
  removeNotification: (id: string) => void;
  setIsMobile: (isMobile: boolean) => void;
  clearNotifications: () => void;
}

export const useUIStore = create<UIState>()(
  subscribeWithSelector(
    immer((set) => ({
      sidebarOpen: false,
      isMobile: false,
      modalOpen: false,
      currentModal: null,
      notifications: [],

      setIsMobile: (isMobile: boolean) =>
        set((state) => {
          state.isMobile = isMobile;
        }),

      toggleSidebar: () =>
        set((state) => {
          state.sidebarOpen = !state.sidebarOpen;
        }),

      setSidebarOpen: (open: boolean) =>
        set((state) => {
          state.sidebarOpen = open;
        }),

      openModal: (modalId: string) =>
        set((state) => {
          state.modalOpen = true;
          state.currentModal = modalId;
        }),

      closeModal: () =>
        set((state) => {
          state.modalOpen = false;
          state.currentModal = null;
        }),

      addNotification: (notification) =>
        set((state) => {
          state.notifications.push({
            ...notification,
            id: crypto.randomUUID(),
            timestamp: new Date(),
          });
        }),

      removeNotification: (id: string) =>
        set((state) => {
          state.notifications = state.notifications.filter((n) => n.id !== id);
        }),

      clearNotifications: () =>
        set((state) => {
          state.notifications = [];
        }),
    }))
  )
);

export const useNotifications = () => {
    const notifications = useUIStore((state) => state.notifications);
    const addNotification = useUIStore((state) => state.addNotification);
    const removeNotification = useUIStore((state) => state.removeNotification);
    const clearNotifications = useUIStore((state) => state.clearNotifications);
  
    const success = (title: string, message: string) =>
      addNotification({ type: 'success', title, message });
  
    const error = (title: string, message: string) =>
      addNotification({ type: 'error', title, message });
  
    const warning = (title: string, message: string) =>
      addNotification({ type: 'warning', title, message });
  
    const info = (title: string, message: string) =>
      addNotification({ type: 'info', title, message });
  
    return {
      notifications,
      addNotification,
      removeNotification,
      clearNotifications,
      success,
      error,
      warning,
      info,
    };
  };