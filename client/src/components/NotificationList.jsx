import React from 'react';
import NotificationItem from './NotificationItem';

export default function NotificationList({ notifications, onMarkRead, onDismiss }) {
  if (!notifications || notifications.length === 0) {
    return <div className="center small">No notifications</div>;
  }
  return (
    <div className="notifications-list">
      {notifications.map(n => (
        <NotificationItem key={n.id} n={n} onMarkRead={onMarkRead} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
