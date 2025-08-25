import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  MapPin,
  Activity,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Clock,
  Plus,
  Sun,
  Cloud,
  CloudRain,
  Thermometer,
} from 'lucide-react';

const Dashboardz = ({ onModuleSelect, onNavigateToSensors, onAddGreenhouse }) => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper: Get latest sensor data (by timestamp) for each module
  const processApiData = (data) => {
    const result = [];

    for (const [moduleId, sensorArr] of Object.entries(data)) {
      if (!sensorArr.length) continue;

      const latestSensorData = sensorArr.reduce((latest, current) =>
        Number(current.timestamp) > Number(latest.timestamp) ? current : latest
      );

      // Map dynamic values from API
      result.push({
        id: moduleId,
        name: moduleId.replace('_', ' ').toUpperCase(),
        location: latestSensorData.location || 'Unknown', // in case API adds location later
        status: 'active', // can add logic later based on valveStatus, irrigation, etc.
        crop: latestSensorData.croptype || 'Unknown',
        cropHealth: 'good', // optional: compute based on sensor thresholds later
        weather: {
          condition: 'sunny', // optional: compute based on temperature/humidity
          temperature: parseFloat(latestSensorData.temperature) || 0,
          humidity: latestSensorData.humidity || 0,
          description: `Temp: ${latestSensorData.temperature || 0}°C • Humidity: ${latestSensorData.humidity || 0}%`,
        },
        lastUpdated: new Date(Number(latestSensorData.timestamp)).toLocaleString(),
        sensorData: latestSensorData,
      });
    }

    return result;
  };

  useEffect(() => {
    setLoading(true);
    fetch(
      'https://8j84zathh0.execute-api.ap-south-1.amazonaws.com/sensor-data'
    )
      .then((res) => res.json())
      .then((data) => {
        const processedModules = processApiData(data);
        setModules(processedModules);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Fetch error:', err);
        setLoading(false);
      });
  }, []);

  // UI Helpers (status, health, crop icons)
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'critical':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4" />;
      case 'critical':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getCropIcon = (cropName) => {
    switch (cropName.toLowerCase()) {
      case 'tomatoes':
        return '🍅';
      case 'lettuce':
        return '🥬';
      case 'peppers':
        return '🌶️';
      case 'tea':
        return '🍵';
      default:
        return '🌱';
    }
  };

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'sunny':
        return <Sun className="w-5 h-5 text-yellow-500" />;
      case 'cloudy':
        return <Cloud className="w-5 h-5 text-gray-500" />;
      case 'hot':
        return <Thermometer className="w-5 h-5 text-red-500" />;
      case 'rainy':
        return <CloudRain className="w-5 h-5 text-blue-500" />;
      default:
        return <Sun className="w-5 h-5 text-gray-500" />;
    }
  };

  const getHealthColor = (health) => {
    switch (health) {
      case 'excellent':
        return 'text-green-600 bg-green-50';
      case 'good':
        return 'text-blue-600 bg-blue-50';
      case 'needs attention':
        return 'text-yellow-600 bg-yellow-50';
      case 'poor':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getHealthIcon = (health) => {
    switch (health) {
      case 'excellent':
        return '💚';
      case 'good':
        return '💙';
      case 'needs attention':
        return '💛';
      case 'poor':
        return '❤️';
      default:
        return '💚';
    }
  };

  const handleModuleClick = (module) => {
    if (onModuleSelect) onModuleSelect(module);
    if (onNavigateToSensors) onNavigateToSensors(module.id);
  };

  const handleAddGreenhouse = () => {
    alert('Add Greenhouse clicked!');
    if (onAddGreenhouse) onAddGreenhouse();
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600 font-semibold">
        Loading sensor data...
      </div>
    );
  }

  if (modules.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600 font-semibold">
        No sensor data available.
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>
          <p className="text-gray-600 mt-1">Monitor your agricultural modules and crops</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2 bg-green-50 px-3 py-2 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-green-700">Live Updates</span>
          </div>
          <Button
            onClick={handleAddGreenhouse}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Greenhouse
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Modules', value: modules.length, icon: Activity, color: 'text-green-600' },
          { label: 'Warnings', value: 0, icon: AlertTriangle, color: 'text-yellow-600' },
          { label: 'Critical Alerts', value: 0, icon: AlertTriangle, color: 'text-red-600' },
          {
            label: 'Total Crops',
            value: [...new Set(modules.map((m) => m.crop))].length,
            icon: TrendingUp,
            color: 'text-blue-600',
          },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Module Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {modules.map((module) => (
          <Card
            key={module.id}
            className="hover:shadow-xl transition-all duration-300 border-2 hover:border-green-200 cursor-pointer transform hover:scale-105"
            onClick={() => handleModuleClick(module)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-gray-800">{module.name}</CardTitle>
                  <div className="flex items-center space-x-1 mt-1">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <p className="text-sm text-gray-500">{module.location}</p>
                  </div>
                </div>
                <Badge className={`${getStatusColor(module.status)} border-0 capitalize`}>
                  {getStatusIcon(module.status)}
                  <span className="ml-1">{module.status}</span>
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Crop Info */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{getCropIcon(module.crop)}</div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Crop</p>
                    <p className="text-lg font-semibold text-gray-800 capitalize">{module.crop}</p>
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  {module.sensorData.sensor_id ? '1 sensor' : 'No sensor'}
                </div>
              </div>

              {/* Crop Health */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{getHealthIcon(module.cropHealth)}</div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Health Status</p>
                    <p
                      className={`text-sm font-semibold px-2 py-1 rounded-full capitalize ${getHealthColor(
                        module.cropHealth
                      )}`}
                    >
                      {module.cropHealth}
                    </p>
                  </div>
                </div>
              </div>

              {/* Weather */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {getWeatherIcon(module.weather.condition)}
                  <div>
                    <p className="text-sm font-medium text-gray-600">Weather</p>
                    <p className="text-sm font-semibold text-gray-800">{module.weather.description}</p>
                    <p className="text-xs text-gray-500">
                      {module.weather.temperature}°C • {module.weather.humidity}% humidity
                    </p>
                  </div>
                </div>
              </div>

              {/* Last Updated */}
              <div className="flex items-center justify-center space-x-2 text-xs text-gray-500 pt-2 border-t">
                <Clock className="w-4 h-4" />
                <span>Last updated: {module.lastUpdated}</span>
              </div>

              {/* View Sensors Button */}
              <div className="text-center">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white border-0"
                >
                  <Activity className="w-4 h-4 mr-2" />
                  View Live Sensors
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Dashboardz;
