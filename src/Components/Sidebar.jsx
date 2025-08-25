import React from 'react';
import { 
  Home, 
  BarChart3, 
  Bell, 
  Settings, 
  History, 
  Sprout,
  Activity,
  Sliders
} from 'lucide-react';

const Sidebar = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', color: 'text-blue-600' },
    { id: 'sensors', icon: Activity, label: 'Live Sensors', color: 'text-green-600' },
    { id: 'charts', icon: BarChart3, label: 'Analytics', color: 'text-purple-600' },
    { id: 'alerts', icon: Bell, label: 'Alerts', color: 'text-red-600' },
    { id: 'crops', icon: Sprout, label: 'Crop Info', color: 'text-emerald-600' },
    { id: 'actuators', icon: Sliders, label: 'Actuators', color: 'text-orange-600' },
    { id: 'history', icon: History, label: 'History', color: 'text-indigo-600' },
    { id: 'settings', icon: Settings, label: 'Settings', color: 'text-gray-600' }
  ];

  return (
    <div className="w-64 bg-white shadow-lg h-full border-r border-gray-200">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">GreenSync</h1>
            <p className="text-sm text-gray-500"></p>
          </div>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                  isActive
                    ? 'bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-500 text-green-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-green-600' : item.color}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;