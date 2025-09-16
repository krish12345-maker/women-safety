import React from 'react';
import { Bell, Settings, User, Wifi } from 'lucide-react';

interface HeaderProps {
  addNotification: (notification: { type: 'success' | 'error' | 'warning' | 'info'; title: string; message: string; duration?: number }) => string;
  actualTheme?: 'dark' | 'light';
}

const Header: React.FC<HeaderProps> = ({ addNotification, actualTheme = 'dark' }) => {
  const handleNotificationClick = () => {
    addNotification({
      type: 'info',
      title: 'Notification Center',
      message: 'You have 3 unread notifications. Check the notification panel for details.',
      duration: 4000
    });
  };

  const handleSettingsClick = () => {
    addNotification({
      type: 'info',
      title: 'Settings',
      message: 'Opening system settings panel',
      duration: 3000
    });
  };

  return (
    <header className={`px-6 py-4 border-b transition-colors ${
      actualTheme === 'light' 
        ? 'bg-white border-gray-200' 
        : 'bg-gray-800 border-gray-700'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Wifi className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className={`text-2xl font-bold ${
              actualTheme === 'light' ? 'text-gray-900' : 'text-white'
            }`}>Women Safety Analytics</h1>
            <p className={`text-sm ${
              actualTheme === 'light' ? 'text-gray-600' : 'text-gray-400'
            }`}>Real-time Surveillance & Threat Detection</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className={actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'}>System Active</span>
          </div>
          
          <button 
            onClick={handleNotificationClick}
            className={`p-2 rounded-lg transition-colors relative ${
              actualTheme === 'light' 
                ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100' 
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <Bell className="h-5 w-5" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
              3
            </div>
          </button>
          
          <button 
            onClick={handleSettingsClick}
            className={`p-2 rounded-lg transition-colors ${
              actualTheme === 'light' 
                ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100' 
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <Settings className="h-5 w-5" />
          </button>
          
          <div className={`flex items-center space-x-2 pl-4 border-l ${
            actualTheme === 'light' ? 'border-gray-200' : 'border-gray-700'
          }`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              actualTheme === 'light' ? 'bg-gray-200' : 'bg-gray-600'
            }`}>
              <User className="h-5 w-5" />
            </div>
            <div className="text-sm">
              <p className={`font-medium ${
                actualTheme === 'light' ? 'text-gray-900' : 'text-white'
              }`}>Security Officer</p>
              <p className={actualTheme === 'light' ? 'text-gray-600' : 'text-gray-400'}>Control Center</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;