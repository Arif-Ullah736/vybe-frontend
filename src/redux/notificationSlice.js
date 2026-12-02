import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  notifications: [],
  unreadCount: 0,
  loading: false,
  error: null,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    setNotificationsLoading: (state, action) => {
      state.loading = action.payload;
      if (action.payload) state.error = null;
    },
    setNotifications: (state, action) => {
      const { notifications, unreadCount } = action.payload;
      const receivedIds = new Set(notifications.map((item) => item._id));
      const receivedDuringFetch = state.notifications.filter(
        (item) => !receivedIds.has(item._id),
      );
      state.notifications = [...receivedDuringFetch, ...notifications].sort(
        (first, second) =>
          new Date(second.createdAt).getTime() -
          new Date(first.createdAt).getTime(),
      );
      state.unreadCount =
        unreadCount +
        receivedDuringFetch.filter((item) => !item.isRead).length;
      state.loading = false;
      state.error = null;
    },
    setNotificationsError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    addNotification: (state, action) => {
      const notification = action.payload;
      if (state.notifications.some((item) => item._id === notification._id)) {
        return;
      }

      state.notifications.unshift(notification);
      if (!notification.isRead) state.unreadCount += 1;
    },
    markNotificationRead: (state, action) => {
      const notification = state.notifications.find(
        (item) => item._id === action.payload,
      );
      if (notification && !notification.isRead) {
        notification.isRead = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllNotificationsRead: (state) => {
      state.notifications.forEach((notification) => {
        notification.isRead = true;
      });
      state.unreadCount = 0;
    },
    removeNotification: (state, action) => {
      const notification = state.notifications.find(
        (item) => item._id === action.payload,
      );
      if (notification && !notification.isRead) {
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
      state.notifications = state.notifications.filter(
        (item) => item._id !== action.payload,
      );
    },
    clearNotifications: () => initialState,
  },
});

export const {
  setNotificationsLoading,
  setNotifications,
  setNotificationsError,
  addNotification,
  markNotificationRead,
  markAllNotificationsRead,
  removeNotification,
  clearNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;
