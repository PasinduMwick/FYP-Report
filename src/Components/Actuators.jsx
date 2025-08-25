import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  Droplets,
  Leaf,
  Settings,
  Play,
  Pause,
  RotateCcw,
  Activity,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

const formatDateTime = (timestamp) => {
  if (!timestamp) return 'N/A';
  // Handle both string timestamps and numeric timestamps
  const date = new Date(typeof timestamp === 'string' ? parseInt(timestamp) : timestamp);
  if (isNaN(date)) return 'Invalid date';
  return date.toLocaleString();
};

const API_URL = 'https://8j84zathh0.execute-api.ap-south-1.amazonaws.com/sensor-data';

const Actuators = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  const mapApiDataToModules = (apiData) => {
    return Object.entries(apiData).map(([moduleId, sensorArray]) => {
      // Get the most recent sensor reading for each sensor_id
      const sensorGroups = {};
      sensorArray.forEach(reading => {
        const sensorId = reading.sensor_id;
        if (!sensorGroups[sensorId] || reading.timestamp > sensorGroups[sensorId].timestamp) {
          sensorGroups[sensorId] = reading;
        }
      });

      // Get the most recent reading for module-level data (using any sensor's data since they have same irrigation/fertilizer info)
      const latestReading = sensorArray.reduce((latest, current) => {
        return current.timestamp > latest.timestamp ? current : latest;
      }, sensorArray[0]);

      // Convert sensor groups to sensor modules
      const sensorModules = Object.entries(sensorGroups).map(([sensorId, sensorData]) => ({
        id: sensorId,
        sensors: {
          temperature: { 
            value: parseFloat(sensorData.temperature) || 0, 
            threshold: { min: 15, max: 35 } 
          },
          humidity: { 
            value: parseInt(sensorData.humidity) || 0, 
            threshold: { min: 30, max: 80 } 
          },
          soilMoisture: { 
            value: parseInt(sensorData.humidity) || 0, // Using humidity as soil moisture proxy
            threshold: { min: 20, max: 60 } 
          },
          nutrients: { 
            value: parseFloat(sensorData.nitrogen) || 0, 
            threshold: { min: 10, max: 50 } 
          },
          ph: { 
            value: parseFloat(sensorData.pH) || 7, 
            threshold: { min: 6.0, max: 7.5 } 
          }
        }
      }));

      return {
        id: moduleId,
        name: moduleId.replace(/_/g, ' ').toUpperCase(),
        location: 'Smart Farm Location',
        crop: 'Mixed Crops',
        status: 'active',
        lastFertilized: latestReading.lastFertilized,
        nextFertilization: latestReading.nextScheduledFertilizer,
        lastIrrigation: latestReading.lastIrrigation,
        nextIrrigation: latestReading.nextScheduledWater,
        waterUsage: latestReading.waterUsage || 0,
        fertilizerUsage: latestReading.fertilizerUsage || 0,
        sensorModules,
        actuators: {
          irrigation: { 
            status: latestReading.valveStatusWater > 50 ? 'on' : 'off', 
            autoMode: false 
          },
          fertilization: { 
            status: latestReading.valveStatusFertilizer > 50 ? 'on' : 'off', 
            autoMode: false 
          }
        }
      };
    });
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        const mappedModules = mapApiDataToModules(data);
        setModules(mappedModules);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch sensor data:', error);
        setLoading(false);
      }
    }
    
    fetchData();
    
    // Set up periodic refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const getActuatorIcon = (actuatorType) => {
    switch (actuatorType) {
      case 'irrigation': return <Droplets className="w-5 h-5 text-blue-500" />;
      case 'fertilization': return <Leaf className="w-5 h-5 text-green-500" />;
      default: return <Activity className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'on': return 'bg-green-100 text-green-800';
      case 'off': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'on': return <Play className="w-4 h-4" />;
      case 'off': return <Pause className="w-4 h-4" />;
      default: return <Pause className="w-4 h-4" />;
    }
  };

  const toggleActuator = (moduleId, actuatorType) => {
    setModules(prevModules =>
      prevModules.map(module =>
        module.id === moduleId
          ? {
              ...module,
              actuators: {
                ...module.actuators,
                [actuatorType]: {
                  ...module.actuators[actuatorType],
                  status: module.actuators[actuatorType].status === 'on' ? 'off' : 'on'
                }
              }
            }
          : module
      )
    );
  };

  const toggleAutoMode = (moduleId, actuatorType) => {
    setModules(prevModules =>
      prevModules.map(module =>
        module.id === moduleId
          ? {
              ...module,
              actuators: {
                ...module.actuators,
                [actuatorType]: {
                  ...module.actuators[actuatorType],
                  autoMode: !module.actuators[actuatorType].autoMode
                }
              }
            }
          : module
      )
    );
  };

  const resetActuator = (moduleId, actuatorType) => {
    setModules(prevModules =>
      prevModules.map(module =>
        module.id === moduleId
          ? {
              ...module,
              actuators: {
                ...module.actuators,
                [actuatorType]: { status: 'off', autoMode: false }
              }
            }
          : module
      )
    );
  };

  const getRecommendation = (module, actuatorType) => {
    if (!module.sensorModules || module.sensorModules.length === 0) {
      return { type: 'info', message: 'No sensor data available for recommendations' };
    }

    const avg = module.sensorModules.reduce((acc, sm) => {
      acc.temperature += sm.sensors.temperature.value || 0;
      acc.humidity += sm.sensors.humidity.value || 0;
      acc.soilMoisture += sm.sensors.soilMoisture.value || 0;
      acc.nutrients += sm.sensors.nutrients.value || 0;
      acc.ph += sm.sensors.ph.value || 0;
      return acc;
    }, { temperature: 0, humidity: 0, soilMoisture: 0, nutrients: 0, ph: 0 });

    const count = module.sensorModules.length;
    const sensors = {
      temperature: avg.temperature / count,
      humidity: avg.humidity / count,
      soilMoisture: avg.soilMoisture / count,
      nutrients: avg.nutrients / count,
      ph: avg.ph / count
    };

    switch (actuatorType) {
      case 'irrigation':
        if (sensors.soilMoisture < 20) return { type: 'warning', message: 'Soil moisture low - irrigation recommended' };
        if (sensors.soilMoisture > 60) return { type: 'caution', message: 'Soil moisture high - avoid irrigation' };
        return { type: 'ok', message: 'Soil moisture within optimal range' };
      case 'fertilization':
        if (sensors.nutrients < 1) return { type: 'warning', message: 'Nutrient levels low - fertilization recommended' };
        if (sensors.nutrients > 2) return { type: 'caution', message: 'Nutrient levels high - avoid fertilization' };
        if (sensors.ph < 6.0 || sensors.ph > 7.5) return { type: 'warning', message: 'pH out of range - fertilization needed' };
        return { type: 'ok', message: 'Nutrient levels within optimal range' };
      default:
        return { type: 'ok', message: 'No recommendations available' };
    }
  };

  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'caution': return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case 'ok': return <CheckCircle className="w-4 h-4 text-green-500" />;
      default: return <CheckCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTotalActuators = () => modules.reduce((t, m) => t + Object.keys(m.actuators).length, 0);
  const getActiveActuators = () => modules.reduce((t, m) => t + Object.values(m.actuators).filter(a => a.status === 'on').length, 0);
  const getAutoModeActuators = () => modules.reduce((t, m) => t + Object.values(m.actuators).filter(a => a.autoMode).length, 0);

  if (loading) return <div className="p-6 text-center text-gray-500">Loading sensor and actuator data...</div>;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Actuator Control System</h2>
          <p className="text-gray-600 mt-1">Manual and automated control of irrigation and fertilization</p>
        </div>
        <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-lg">
          <Activity className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium text-blue-700">{getActiveActuators()} / {getTotalActuators()} Active</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Total Actuators', value: getTotalActuators(), icon: Settings, color: 'text-gray-600', bgColor: 'bg-gray-50' },
          { label: 'Active', value: getActiveActuators(), icon: Play, color: 'text-green-600', bgColor: 'bg-green-50' },
          { label: 'Auto Mode', value: getAutoModeActuators(), icon: RotateCcw, color: 'text-blue-600', bgColor: 'bg-blue-50' }
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} className="hover:shadow-md">
              <CardContent className="p-4">
                <div className={`flex items-center justify-between ${stat.bgColor} p-3 rounded-lg`}>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Module Controls */}
      {modules.map(module => (
        <Card key={module.id} className="border-2 hover:shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">{module.name}</CardTitle>
                <p className="text-sm text-gray-500">{module.location} • {module.crop} • {module.sensorModules?.length || 0} sensor modules</p>
              </div>
              <Badge className="bg-green-100 text-green-800 border-0"><Activity className="w-4 h-4 mr-1" />{module.status}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(module.actuators).map(([actuatorType, actuatorData]) => {
                const recommendation = getRecommendation(module, actuatorType);
                return (
                  <div key={actuatorType} className="p-4 border rounded-lg bg-gray-50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {getActuatorIcon(actuatorType)}
                        <span className="font-medium text-gray-800 capitalize">{actuatorType}</span>
                      </div>
                      <Badge className={`${getStatusColor(actuatorData.status)} border-0`}>{getStatusIcon(actuatorData.status)}<span className="ml-1 capitalize">{actuatorData.status}</span></Badge>
                    </div>

                    {actuatorType === 'irrigation' && (
                      <div className="mb-3 p-3 rounded-md bg-blue-50 border border-blue-100 text-sm text-blue-800">
                        💧 <strong>Water Used:</strong> {module.waterUsage} liters<br />
                        🕒 <strong>Last:</strong> {formatDateTime(module.lastIrrigation)}<br />
                        🔜 <strong>Next:</strong> {formatDateTime(module.nextIrrigation)}
                      </div>
                    )}

                    {actuatorType === 'fertilization' && (
                      <div className="mb-3 p-3 rounded-md bg-green-50 border border-green-100 text-sm text-green-800">
                        🌿 <strong>Fertilizer Used:</strong> {module.fertilizerUsage} kg<br />
                        🕒 <strong>Last:</strong> {formatDateTime(module.lastFertilized)}<br />
                        🔜 <strong>Next:</strong> {formatDateTime(module.nextFertilization)}
                      </div>
                    )}

                    {/* Control buttons */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Manual Control</span>
                        <Button variant={actuatorData.status === 'on' ? "default" : "outline"} size="sm" onClick={() => toggleActuator(module.id, actuatorType)} className={actuatorData.status === 'on' ? 'bg-green-500' : ''}>{actuatorData.status === 'on' ? 'Turn Off' : 'Turn On'}</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Auto Mode</span>
                        <Button variant={actuatorData.autoMode ? "default" : "outline"} size="sm" onClick={() => toggleAutoMode(module.id, actuatorType)} className={actuatorData.autoMode ? 'bg-blue-500' : ''}>{actuatorData.autoMode ? 'ON' : 'OFF'}</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Reset</span>
                        <Button variant="outline" size="sm" onClick={() => resetActuator(module.id, actuatorType)}><RotateCcw className="w-4 h-4 mr-1" />Reset</Button>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-white rounded-lg border">
                      <div className="flex items-start space-x-2">
                        {getRecommendationIcon(recommendation.type)}
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-1">AI Recommendation</p>
                          <p className="text-sm text-gray-700">{recommendation.message}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>System Status Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-800">Active Actuators</h3>
              {modules.map(module => (
                <div key={module.id} className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm font-medium text-gray-700">{module.name}</span>
                  <div className="flex items-center space-x-2">
                    {Object.entries(module.actuators).map(([type, data]) => (
                      <div key={type} className="flex items-center space-x-1">
                        {getActuatorIcon(type)}
                        <span className={`text-xs px-2 py-1 rounded ${
                          data.status === 'on' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {data.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-800">Auto Mode Status</h3>
              {modules.map(module => (
                <div key={module.id} className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm font-medium text-gray-700">{module.name}</span>
                  <div className="flex items-center space-x-2">
                    {Object.entries(module.actuators).map(([type, data]) => (
                      <div key={type} className="flex items-center space-x-1">
                        {getActuatorIcon(type)}
                        <span className={`text-xs px-2 py-1 rounded ${
                          data.autoMode ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {data.autoMode ? 'ON' : 'OFF'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Actuators;