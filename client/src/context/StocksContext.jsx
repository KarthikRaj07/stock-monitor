import React, { createContext, useEffect, useState } from 'react';
import sampleData from '../constants/sampleData';
import createNotificationFor from '../utils/createNotification';

export const StocksContext = createContext();

const STORAGE_KEYS = {
  stocks: 'ss_stocks',
  notifications: 'ss_notifications'
};

export function StocksProvider({ children }) {
  const [stocks, setStocks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.stocks);
      return raw ? JSON.parse(raw) : sampleData;
    } catch {
      return sampleData;
    }
  });

  const [notifications, setNotifications] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.notifications);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // request Notification permission once (optional)
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
  }, []);

  // detection logic: create notifications when stocks change
  useEffect(() => {
    const newAlerts = [];
    stocks.forEach(s => {
      if (s.quantity === 0) {
        newAlerts.push(createNotificationFor(s, 'out-of-stock'));
      } else if (s.quantity <= s.lowThreshold) {
        newAlerts.push(createNotificationFor(s, 'low-stock'));
      }
    });

    setNotifications(prev => {
      const map = new Map(prev.map(n => [n.key, n]));
      let fired = [];
      newAlerts.forEach(n => {
        // add or update
        if (!map.has(n.key)) {
          map.set(n.key, n);
          fired.push(n); // newly created
        }
      });
      const merged = Array.from(map.values()).sort((a,b)=> b.createdAt - a.createdAt);

      // For any new out-of-stock notifications, show browser notification (if permission)
      fired.forEach(n => {
        if (n.type === 'out-of-stock' && 'Notification' in window && Notification.permission === 'granted') {
          try {
            new Notification(n.title, { body: n.message });
          } catch (e) {}
        }
      });

      return merged;
    });
  }, [stocks]);

  // persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.stocks, JSON.stringify(stocks));
    } catch {}
  }, [stocks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
    } catch {}
  }, [notifications]);

  // actions
  function updateStockQuantity(stockId, newQty) {
    setStocks(prev => prev.map(s => s.id === stockId ? { ...s, quantity: newQty } : s));
  }

  function markNotificationRead(notificationId) {
    setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, read: true } : n));
  }

  function dismissNotification(notificationId) {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  }

  function refreshStocksFromAPI(mock = false) {
    // optional: if you have API, fetch here. For now simulate by toggling sample or doing nothing.
    if (mock) setStocks(sampleData);
  }

  return (
    <StocksContext.Provider value={{
      stocks,
      setStocks,
      notifications,
      updateStockQuantity,
      markNotificationRead,
      dismissNotification,
      refreshStocksFromAPI
    }}>
      {children}
    </StocksContext.Provider>
  );
}
