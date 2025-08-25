import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  X,
  Bell,
  BellRing,
  Info
} from 'lucide-react';
import { mockAlerts } from '../data/mock';

const Alerts = () => {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [filter, setFilter] = useState('all');

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'info': return <Info className="w-5 h-5 text-blue-500" />;
      case 'unacknowledged': return <BellRing className="w-5 h-5 text-gray-500" />;
      default: return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'critical': return 'bg-red-50 border-red-200 text-red-800';
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'info': return 'bg-blue-50 border-blue-200 text-blue-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getBadgeColor = (type) => {
    switch (type) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'info': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const acknowledgeAlert = (alertId) => {
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.id === alertId ? { ...alert, acknowledged: true } : alert
      )
    );
  };

  const dismissAlert = (alertId) => {
    setAlerts(prevAlerts => prevAlerts.filter(alert => alert.id !== alertId));
  };

  const filteredAlerts = alerts.filter(alert => {
    const type = (alert.type || '').toLowerCase();
    if (filter === 'all') return true;
    if (filter === 'unacknowledged') return !alert.acknowledged;
    return type === filter;
  });

  const formatTimeAgo = (timestamp) => {
    if (!timestamp) return 'Unknown time';
    const alertTime = new Date(timestamp);
    if (isNaN(alertTime)) return 'Invalid time';

    const now = new Date();
    const diffMs = now - alertTime;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return `${Math.floor(diffMins / 1440)}d ago`;
  };

  const alertCounts = {
    critical: alerts.filter(a => (a.type || '').toLowerCase() === 'critical').length,
    warning: alerts.filter(a => (a.type || '').toLowerCase() === 'warning').length,
    info: alerts.filter(a => (a.type || '').toLowerCase() === 'info').length,
    unacknowledged: alerts.filter(a => !a.acknowledged).length
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Alerts & Notifications</h2>
          <p className="text-gray-600 mt-1">Monitor system alerts and threshold breaches</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2 bg-red-50 px-3 py-2 rounded-lg">
            <BellRing className="w-4 h-4 text-red-500" />
            <span className="text-sm font-medium text-red-700">
              {alertCounts.unacknowledged} Unacknowledged
            </span>
          </div>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Critical', value: alertCounts.critical, color: 'text-red-600', bgColor: 'bg-red-50' },
          { label: 'Warning', value: alertCounts.warning, color: 'text-yellow-600', bgColor: 'bg-yellow-50' },
          { label: 'Info', value: alertCounts.info, color: 'text-blue-600', bgColor: 'bg-blue-50' },
          { label: 'Unacknowledged', value: alertCounts.unacknowledged, color: 'text-gray-600', bgColor: 'bg-gray-50' }
        ].map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow duration-200">
            <CardContent className="p-4">
              <div className={`flex items-center justify-between ${stat.bgColor} p-3 rounded-lg`}>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bgColor} rounded-full flex items-center justify-center`}>
                  {getAlertIcon(stat.label.toLowerCase())}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filter Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>Filter Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Alerts' },
              { id: 'critical', label: 'Critical' },
              { id: 'warning', label: 'Warning' },
              { id: 'info', label: 'Info' },
              { id: 'unacknowledged', label: 'Unacknowledged' }
            ].map(filterOption => (
              <Button
                key={filterOption.id}
                variant={filter === filterOption.id ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(filterOption.id)}
              >
                {filterOption.label}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">No Alerts Found</h3>
              <p className="text-gray-600">
                {filter === 'all' 
                  ? 'No alerts to display at the moment.' 
                  : `No ${filter} alerts found.`}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredAlerts.map((alert) => (
            <Card 
              key={alert.id} 
              className={`border-l-4 ${getAlertColor((alert.type || '').toLowerCase())} ${
                alert.acknowledged ? 'opacity-60' : ''
              } transition-all duration-200 hover:shadow-md`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getAlertIcon((alert.type || '').toLowerCase())}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-gray-800">{alert.moduleName}</h3>
                        <Badge className={`${getBadgeColor((alert.type || '').toLowerCase())} border-0 capitalize`}>
                          {alert.type}
                        </Badge>
                        {alert.acknowledged && (
                          <Badge className="bg-green-100 text-green-800 border-0">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Acknowledged
                          </Badge>
                        )}
                      </div>
                      <p className="text-gray-700 mb-2">{alert.message}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{formatTimeAgo(alert.timestamp)}</span>
                        </div>
                        <span className="capitalize">Sensor: {alert.sensor}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {!alert.acknowledged && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="text-green-600 hover:text-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Acknowledge
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => dismissAlert(alert.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Dismiss
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Alerts;
