import { useState } from 'react';
import { Notification } from '../types';

const Notifications = () => {
  const [notifications] = useState<Notification[]>([
    {
      id: '1',
      userId: '1',
      title: 'Welcome Bonus',
      message: 'Your $100 welcome bonus has been credited to your account!',
      type: 'success',
      read: false,
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: '2',
      userId: '1',
      title: 'Bet Won',
      message: 'Congratulations! Your bet on Lakers vs Celtics won $250!',
      type: 'success',
      read: false,
      timestamp: new Date(Date.now() - 7200000),
    },
    {
      id: '3',
      userId: '1',
      title: 'Withdrawal Processed',
      message: 'Your withdrawal of $200 has been processed successfully.',
      type: 'info',
      read: true,
      timestamp: new Date(Date.now() - 86400000),
    },
    {
      id: '4',
      userId: '1',
      title: 'KYC Pending',
      message: 'Please complete your KYC verification to unlock full features.',
      type: 'warning',
      read: false,
      timestamp: new Date(Date.now() - 172800000),
    },
    {
      id: '5',
      userId: '1',
      title: 'New Promotion',
      message: 'Get 50 free spins on Starburst! Use code: SPIN50',
      type: 'info',
      read: true,
      timestamp: new Date(Date.now() - 259200000),
    },
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return '✅';
      case 'warning':
        return '⚠️';
      case 'error':
        return '❌';
      default:
        return 'ℹ️';
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-green-500/30 bg-green-500/5';
      case 'warning':
        return 'border-yellow-500/30 bg-yellow-500/5';
      case 'error':
        return 'border-red-500/30 bg-red-500/5';
      default:
        return 'border-blue-500/30 bg-blue-500/5';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">🔔 Notifications</h1>
            <p className="text-gray-400">
              You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
            </p>
          </div>
          <button className="px-4 py-2 bg-gold/20 hover:bg-gold/30 text-gold rounded-lg transition-colors">
            Mark all as read
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-dark-card rounded-xl p-6 border transition-all cursor-pointer hover:scale-[1.01] animate-fadeIn ${
              notification.read ? 'border-gold/10 opacity-75' : 'border-gold/30'
            } ${getColor(notification.type)}`}
          >
            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">{getIcon(notification.type)}</div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-white">{notification.title}</h3>
                  {!notification.read && (
                    <span className="w-2 h-2 bg-gold rounded-full"></span>
                  )}
                </div>
                <p className="text-gray-400 mb-2">{notification.message}</p>
                <div className="text-xs text-gray-500">
                  {notification.timestamp.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center py-8">
        <button className="text-gold hover:text-gold-light transition-colors">
          Load more notifications
        </button>
      </div>
    </div>
  );
};

export default Notifications;
