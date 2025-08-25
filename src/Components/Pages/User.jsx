import React, { useState } from 'react';
import Sidebar from '../Sidebar';
import Dashboard from './Dashboard';
import LiveSensors from '../LiveSensors';
import Analytics from '../Analytics';
import Alerts from '../Alerts'
import CropInfo from '../CropInfo'
import Actuators from '../Actuators'
import Settings from '../Settings'
import History from '../History'

function User() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'sensors':
        return <LiveSensors />;
      case 'charts':
        return <Analytics />;
      case 'alerts':
        return <Alerts />;
      case 'crops':
        return <CropInfo />;
      case 'actuators':
        return <Actuators />;
      case 'history':
        return <History />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen">
      {/* Fixed Sidebar */}
      <div className="w-64 fixed left-0 top-0 h-full shadow-lg border-r border-gray-200 bg-white">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 overflow-y-auto p-6">
        {renderContent()}
      </main>
    </div>
  );
}

export default User;
