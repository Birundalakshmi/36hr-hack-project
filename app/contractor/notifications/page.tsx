'use client';

import { Bell, CheckCircle, AlertCircle, IndianRupee, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ContractorNotificationsPage() {
  const router = useRouter();
  const notifications = [];

  const getIcon = (type: string) => {
    switch (type) {
      case 'application': return <Bell className="w-5 h-5 text-blue-600" />;
      case 'job': return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'payment': return <IndianRupee className="w-5 h-5 text-green-600" />;
      default: return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => router.back()}
          className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notifications</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Stay updated with your latest activities</p>
      </div>

      <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-500 dark:text-slate-400 text-sm">No notifications yet</p>
            <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">Your notifications will appear here</p>
          </div>
        ) : (
          notifications.map(notification => (
            <div 
              key={notification.id} 
              className="card p-4 border-l-4 border-l-blue-500 bg-blue-50/50 dark:bg-blue-900/10"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-black dark:text-white">
                    {notification.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">
                    {notification.message}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
                    {notification.time}
                  </p>
                </div>
                <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}