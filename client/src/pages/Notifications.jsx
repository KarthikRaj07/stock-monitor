import React from 'react';
import useStocks from '../hooks/useStocks';
import NotificationList from '../components/NotificationList';

export default function Notifications() {
  const { notifications, markNotificationRead, dismissNotification } = useStocks();

  return (
    <div>
      <h2 style={{marginTop:0}}>Notifications</h2>
      <NotificationList
        notifications={notifications}
        onMarkRead={markNotificationRead}
        onDismiss={dismissNotification}
      />
    </div>
  );
}
