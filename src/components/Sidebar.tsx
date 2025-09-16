import React from 'react';

interface SidebarProps {
  menuItems: Array<{
    id: string;
    label: string;
    icon: React.ComponentType<any>;
  }>;
  activeView: string;
  setActiveView: (view: string) => void;
  alertCount: number;
  actualTheme?: 'dark' | 'light';
}

const Sidebar: React.FC<SidebarProps> = ({ menuItems, activeView, setActiveView, alertCount, actualTheme = 'dark' }) => {
  return (
    <aside className={`w-64 border-r min-h-screen transition-colors ${
      actualTheme === 'light' 
        ? 'bg-gray-50 border-gray-200' 
        : 'bg-gray-800 border-gray-700'
    }`}>
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    activeView === item.id
                      ? 'bg-blue-600 text-white'
                      : actualTheme === 'light'
                        ? 'text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                  {item.id === 'alerts' && alertCount > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {alertCount}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;