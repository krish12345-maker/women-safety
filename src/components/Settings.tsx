import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Shield, Camera, Database, Wifi, Save } from 'lucide-react';
import { Theme } from '../hooks/useTheme';

interface SettingsProps {
  addNotification: (notification: { type: 'success' | 'error' | 'warning' | 'info'; title: string; message: string; duration?: number }) => string;
  theme: Theme;
  changeTheme: (newTheme: Theme) => void;
  actualTheme?: 'dark' | 'light';
}

const Settings: React.FC<SettingsProps> = ({ addNotification, theme, changeTheme, actualTheme = 'dark' }) => {
  const [settings, setSettings] = useState({
    notifications: {
      emailAlerts: true,
      pushNotifications: true,
      smsAlerts: false,
      soundAlerts: true
    },
    security: {
      autoLockTimeout: '15',
      twoFactorAuth: true,
      sessionTimeout: '60'
    },
    camera: {
      recordingQuality: 'high',
      motionDetection: true,
      nightVision: true,
      autoFocus: true
    },
    system: {
      language: 'english',
      timezone: 'UTC+5:30',
      autoBackup: true
    }
  });

  const handleSaveSettings = () => {
    addNotification({
      type: 'success',
      title: 'Settings Saved',
      message: 'All system settings have been updated successfully',
      duration: 4000
    });
  };

  const handleThemeChange = (newTheme: Theme) => {
    changeTheme(newTheme);
    addNotification({
      type: 'success',
      title: 'Theme Changed',
      message: `Theme switched to ${newTheme} mode`,
      duration: 3000
    });
  };

  const handleToggle = (category: keyof typeof settings, setting: string) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: !(prev[category] as any)[setting]
      }
    }));
  };

  const handleSelectChange = (category: keyof typeof settings, setting: string, value: string) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-2xl font-bold flex items-center ${
            actualTheme === 'light' ? 'text-gray-900' : 'text-white'
          }`}>
            <SettingsIcon className="h-6 w-6 mr-3 text-blue-400" />
            System Settings
          </h1>
          <p className={`mt-1 ${
            actualTheme === 'light' ? 'text-gray-600' : 'text-gray-400'
          }`}>Configure system preferences and security options</p>
        </div>
        
        <button 
          onClick={handleSaveSettings}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Save className="h-4 w-4" />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Notification Settings */}
        <div className={`rounded-xl p-6 ${
          actualTheme === 'light' ? 'bg-white border border-gray-200' : 'bg-gray-800'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center ${
            actualTheme === 'light' ? 'text-gray-900' : 'text-white'
          }`}>
            <Bell className="h-5 w-5 mr-2 text-yellow-400" />
            Notification Settings
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className={actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Email Alerts</span>
              <button 
                onClick={() => handleToggle('notifications', 'emailAlerts')}
                className={`w-12 h-6 rounded-full transition-colors ${settings.notifications.emailAlerts ? 'bg-blue-600' : 'bg-gray-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.notifications.emailAlerts ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className={actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Push Notifications</span>
              <button 
                onClick={() => handleToggle('notifications', 'pushNotifications')}
                className={`w-12 h-6 rounded-full transition-colors ${settings.notifications.pushNotifications ? 'bg-blue-600' : actualTheme === 'light' ? 'bg-gray-300' : 'bg-gray-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.notifications.pushNotifications ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className={actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'}>SMS Alerts</span>
              <button 
                onClick={() => handleToggle('notifications', 'smsAlerts')}
                className={`w-12 h-6 rounded-full transition-colors ${settings.notifications.smsAlerts ? 'bg-blue-600' : actualTheme === 'light' ? 'bg-gray-300' : 'bg-gray-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.notifications.smsAlerts ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className={actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Sound Alerts</span>
              <button 
                onClick={() => handleToggle('notifications', 'soundAlerts')}
                className={`w-12 h-6 rounded-full transition-colors ${settings.notifications.soundAlerts ? 'bg-blue-600' : actualTheme === 'light' ? 'bg-gray-300' : 'bg-gray-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.notifications.soundAlerts ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className={`rounded-xl p-6 ${
          actualTheme === 'light' ? 'bg-white border border-gray-200' : 'bg-gray-800'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center ${
            actualTheme === 'light' ? 'text-gray-900' : 'text-white'
          }`}>
            <Shield className="h-5 w-5 mr-2 text-green-400" />
            Security Settings
          </h3>
          <div className="space-y-4">
            <div>
              <label className={`block mb-2 ${
                actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'
              }`}>Auto Lock Timeout (minutes)</label>
              <select 
                value={settings.security.autoLockTimeout}
                onChange={(e) => handleSelectChange('security', 'autoLockTimeout', e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border focus:border-blue-500 focus:outline-none ${
                  actualTheme === 'light' 
                    ? 'bg-gray-50 text-gray-900 border-gray-300' 
                    : 'bg-gray-700 text-white border-gray-600'
                }`}
              >
                <option value="5">5 minutes</option>
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className={actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Two-Factor Authentication</span>
              <button 
                onClick={() => handleToggle('security', 'twoFactorAuth')}
                className={`w-12 h-6 rounded-full transition-colors ${settings.security.twoFactorAuth ? 'bg-blue-600' : actualTheme === 'light' ? 'bg-gray-300' : 'bg-gray-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.security.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
            <div>
              <label className={`block mb-2 ${
                actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'
              }`}>Session Timeout (hours)</label>
              <select 
                value={settings.security.sessionTimeout}
                onChange={(e) => handleSelectChange('security', 'sessionTimeout', e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border focus:border-blue-500 focus:outline-none ${
                  actualTheme === 'light' 
                    ? 'bg-gray-50 text-gray-900 border-gray-300' 
                    : 'bg-gray-700 text-white border-gray-600'
                }`}
              >
                <option value="1">1 hour</option>
                <option value="2">2 hours</option>
                <option value="4">4 hours</option>
                <option value="8">8 hours</option>
              </select>
            </div>
          </div>
        </div>

        {/* Camera Settings */}
        <div className={`rounded-xl p-6 ${
          actualTheme === 'light' ? 'bg-white border border-gray-200' : 'bg-gray-800'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center ${
            actualTheme === 'light' ? 'text-gray-900' : 'text-white'
          }`}>
            <Camera className="h-5 w-5 mr-2 text-purple-400" />
            Camera Settings
          </h3>
          <div className="space-y-4">
            <div>
              <label className={`block mb-2 ${
                actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'
              }`}>Recording Quality</label>
              <select 
                value={settings.camera.recordingQuality}
                onChange={(e) => handleSelectChange('camera', 'recordingQuality', e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border focus:border-blue-500 focus:outline-none ${
                  actualTheme === 'light' 
                    ? 'bg-gray-50 text-gray-900 border-gray-300' 
                    : 'bg-gray-700 text-white border-gray-600'
                }`}
              >
                <option value="low">Low (720p)</option>
                <option value="medium">Medium (1080p)</option>
                <option value="high">High (4K)</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className={actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Motion Detection</span>
              <button 
                onClick={() => handleToggle('camera', 'motionDetection')}
                className={`w-12 h-6 rounded-full transition-colors ${settings.camera.motionDetection ? 'bg-blue-600' : actualTheme === 'light' ? 'bg-gray-300' : 'bg-gray-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.camera.motionDetection ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className={actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Night Vision</span>
              <button 
                onClick={() => handleToggle('camera', 'nightVision')}
                className={`w-12 h-6 rounded-full transition-colors ${settings.camera.nightVision ? 'bg-blue-600' : actualTheme === 'light' ? 'bg-gray-300' : 'bg-gray-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.camera.nightVision ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className={actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Auto Focus</span>
              <button 
                onClick={() => handleToggle('camera', 'autoFocus')}
                className={`w-12 h-6 rounded-full transition-colors ${settings.camera.autoFocus ? 'bg-blue-600' : actualTheme === 'light' ? 'bg-gray-300' : 'bg-gray-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.camera.autoFocus ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* System Settings */}
        <div className={`rounded-xl p-6 ${
          actualTheme === 'light' ? 'bg-white border border-gray-200' : 'bg-gray-800'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center ${
            actualTheme === 'light' ? 'text-gray-900' : 'text-white'
          }`}>
            <Database className="h-5 w-5 mr-2 text-blue-400" />
            System Settings
          </h3>
          <div className="space-y-4">
            <div>
              <label className={`block mb-2 ${
                actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'
              }`}>Theme</label>
              <select 
                value={theme}
                onChange={(e) => handleThemeChange(e.target.value as Theme)}
                className={`w-full px-3 py-2 rounded-lg border focus:border-blue-500 focus:outline-none ${
                  actualTheme === 'light' 
                    ? 'bg-gray-50 text-gray-900 border-gray-300' 
                    : 'bg-gray-700 text-white border-gray-600'
                }`}
              >
                <option value="dark">Dark Mode</option>
                <option value="light">Light Mode</option>
                <option value="auto">Auto</option>
              </select>
            </div>
            <div>
              <label className={`block mb-2 ${
                actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'
              }`}>Language</label>
              <select 
                value={settings.system.language}
                onChange={(e) => handleSelectChange('system', 'language', e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border focus:border-blue-500 focus:outline-none ${
                  actualTheme === 'light' 
                    ? 'bg-gray-50 text-gray-900 border-gray-300' 
                    : 'bg-gray-700 text-white border-gray-600'
                }`}
              >
                <option value="english">English</option>
                <option value="hindi">Hindi</option>
                <option value="spanish">Spanish</option>
                <option value="french">French</option>
              </select>
            </div>
            <div>
              <label className={`block mb-2 ${
                actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'
              }`}>Timezone</label>
              <select 
                value={settings.system.timezone}
                onChange={(e) => handleSelectChange('system', 'timezone', e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border focus:border-blue-500 focus:outline-none ${
                  actualTheme === 'light' 
                    ? 'bg-gray-50 text-gray-900 border-gray-300' 
                    : 'bg-gray-700 text-white border-gray-600'
                }`}
              >
                <option value="UTC+5:30">IST (UTC+5:30)</option>
                <option value="UTC+0">GMT (UTC+0)</option>
                <option value="UTC-5">EST (UTC-5)</option>
                <option value="UTC-8">PST (UTC-8)</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className={actualTheme === 'light' ? 'text-gray-700' : 'text-gray-300'}>Auto Backup</span>
              <button 
                onClick={() => handleToggle('system', 'autoBackup')}
                className={`w-12 h-6 rounded-full transition-colors ${settings.system.autoBackup ? 'bg-blue-600' : actualTheme === 'light' ? 'bg-gray-300' : 'bg-gray-600'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${settings.system.autoBackup ? 'translate-x-6' : 'translate-x-1'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* System Information */}
        <div className={`rounded-xl p-6 ${
          actualTheme === 'light' ? 'bg-white border border-gray-200' : 'bg-gray-800'
        }`}>
          <h3 className={`text-lg font-semibold mb-4 flex items-center ${
            actualTheme === 'light' ? 'text-gray-900' : 'text-white'
          }`}>
            <Wifi className="h-5 w-5 mr-2 text-cyan-400" />
            System Information
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className={actualTheme === 'light' ? 'text-gray-600' : 'text-gray-400'}>Version:</span>
              <span className={`ml-2 ${actualTheme === 'light' ? 'text-gray-900' : 'text-white'}`}>v2.1.4</span>
            </div>
            <div>
              <span className={actualTheme === 'light' ? 'text-gray-600' : 'text-gray-400'}>Last Update:</span>
              <span className={`ml-2 ${actualTheme === 'light' ? 'text-gray-900' : 'text-white'}`}>2024-01-15</span>
            </div>
            <div>
              <span className={actualTheme === 'light' ? 'text-gray-600' : 'text-gray-400'}>Status:</span>
              <span className="text-green-400 ml-2">Active</span>
            </div>
            <div>
              <span className={actualTheme === 'light' ? 'text-gray-600' : 'text-gray-400'}>Uptime:</span>
              <span className={`ml-2 ${actualTheme === 'light' ? 'text-gray-900' : 'text-white'}`}>15d 4h 23m</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Settings;
