import { useState, useEffect, useCallback } from 'react';
import { getNotifications as fetchNotifications, markAsRead, markAllAsRead } from '../services/notificationService';
import { useAuth } from './useAuth';

export const useNotifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const loadNotifications = useCallback(async () => {
    if (!user) return;
    try {
      const res = await fetchNotifications();
      setNotifications(res.data.data);
      setUnreadCount(res.data.unreadCount);
    } catch (err) {
      console.error('Failed to load notifications:', err);
    }
  }, [user]);

  useEffect(() => {
    loadNotifications();
    const interval = setInterval(loadNotifications, 30000);
    return () => clearInterval(interval);
  }, [loadNotifications]);

  const readNotification = async (id) => {
    await markAsRead(id);
    loadNotifications();
  };

  const readAll = async () => {
    await markAllAsRead();
    loadNotifications();
  };

  return { notifications, unreadCount, readNotification, readAll, refresh: loadNotifications };
};
