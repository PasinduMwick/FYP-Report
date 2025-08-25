import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  Thermometer, 
  Droplets, 
  Zap, 
  Sun, 
  Activity,
  Beaker,
  Settings,
  RefreshCw,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Plus,
  MapPin,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

const LiveSensors = ({ selectedModuleId, onBackToDashboard }) => {
  const [modules, setModules] = useState([]);
  const [editingThreshold, setEditingThreshold] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [filterModule, setFilterModule] = useState(selectedModuleId || 'all');
  const [currentSensorIndex, setCurrentSensorIndex] = useState(0);
  const [showAddSensorForm, setShowAddSensorForm] = useState(false);
  const [newSensorName, setNewSensorName] = useState('');
  const [newSensorLocation, setNewSensorLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Convert API data into your module structure
  const parseApiDataToModules = (apiData) => {
    return Object.entries(apiData).map(([moduleId, sensorsArray]) => {
      // sensorModules grouped by sensor_id
      const sensorModulesMap = {};
      sensorsArray.forEach(sensor => {
        const sensorId = sensor.sensor_id || 'unknown_sensor';
        if (!sensorModulesMap[sensorId]) {
          sensorModulesMap[sensorId] = {
            id: sensorId,
            name: sensorId,
            location: 'Unknown',
            status: 'active',
            sensors: {}
          };
        }

        const sensorModule = sensorModulesMap[sensorId];

        // Map each sensor parameter with thresholds & units
        const mapSensor = (key, unit, min, max, nameOverride) => {
          const val = sensor[key];
          if (val !== undefined && val !== null) {
            sensorModule.sensors[nameOverride || key] = {
              value: Number(val),
              unit,
              threshold: { min, max }
            };
          }
        };

        mapSensor('temperature', '°C', 15, 35);
        mapSensor('moisture', '%', 30, 70);
        mapSensor('pH', 'pH', 5.5, 7.5, 'soilPH');
        mapSensor('nitrogen', 'ppm', 100, 200);
        mapSensor('phosphorus', 'ppm', 20, 40);
        mapSensor('potassium', 'ppm', 80, 150);
      });

      return {
        id: moduleId,
        name: moduleId.replace(/_/g, ' ').toUpperCase(),
        location: 'Unknown',
        crop: 'Unknown',
        status: 'active',
        sensorModules: Object.values(sensorModulesMap)
      };
    });
  };

  // Fetch data function
  const fetchSensorData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://8j84zathh0.execute-api.ap-south-1.amazonaws.com/sensor-data');
      if (!res.ok) throw new Error(`Error fetching data: ${res.statusText}`);
      const data = await res.json();
      const parsedModules = parseApiDataToModules(data);
      setModules(parsedModules);
      setLastUpdated(new Date());
      setCurrentSensorIndex(0); // Reset sensor navigation on new data
    } catch (err) {
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSensorData();
    const interval = setInterval(fetchSensorData, 500000); // every 500 sec
    return () => clearInterval(interval);
  }, []);

  const filteredModules = filterModule === 'all' 
    ? modules 
    : modules.filter(m => m.id === filterModule);

  const getCurrentSensorModule = (module) => {
    if (!module.sensorModules || module.sensorModules.length === 0) return null;
    return module.sensorModules[currentSensorIndex] || module.sensorModules[0];
  };

  // Helper functions (same as before) — getSensorIcon, getSensorColor, getStatusColor, getStatusIcon, formatSensorName, handleThresholdChange, handlePrevSensor, handleNextSensor, addNewSensorModule
  // Just copy from your previous code, unchanged.

  // For brevity, only refreshData and getSensorIcon here:

  const getSensorIcon = (sensorType) => {
    switch (sensorType) {
      case 'temperature': return <Thermometer className="w-5 h-5" />;
      case 'moisture': return <Droplets className="w-5 h-5" />;
      case 'soilPH': return <Zap className="w-5 h-5" />;
      case 'soilMoisture': return <Droplets className="w-5 h-5" />;
      case 'lightIntensity': return <Sun className="w-5 h-5" />;
      case 'nutrients': return <Beaker className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  const getSensorColor = (value, threshold) => {
    if (value < threshold.min || value > threshold.max) {
      return 'text-red-600 bg-red-50';
    }
    return 'text-green-600 bg-green-50';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'warning': return <AlertTriangle className="w-4 h-4" />;
      case 'critical': return <AlertTriangle className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const formatSensorName = (sensorType) => {
    return sensorType.replace(/([A-Z])/g, ' $1').trim();
  };

  const handleThresholdChange = (moduleId, sensorModuleId, sensorType, type, value) => {
    setModules(prevModules =>
      prevModules.map(module =>
        module.id === moduleId
          ? {
              ...module,
              sensorModules: module.sensorModules.map(sensorModule =>
                sensorModule.id === sensorModuleId
                  ? {
                      ...sensorModule,
                      sensors: {
                        ...sensorModule.sensors,
                        [sensorType]: {
                          ...sensorModule.sensors[sensorType],
                          threshold: {
                            ...sensorModule.sensors[sensorType].threshold,
                            [type]: value[0]
                          }
                        }
                      }
                    }
                  : sensorModule
              )
            }
          : module
      )
    );
  };

  const handlePrevSensor = (module) => {
    if (currentSensorIndex > 0) {
      setCurrentSensorIndex(currentSensorIndex - 1);
    }
  };

  const handleNextSensor = (module) => {
    if (currentSensorIndex < module.sensorModules.length - 1) {
      setCurrentSensorIndex(currentSensorIndex + 1);
    }
  };

  const addNewSensorModule = (moduleId) => {
    if (!newSensorName.trim() || !newSensorLocation.trim()) return;

    const newSensorModule = {
      id: `sensor-${moduleId}-${Date.now()}`,
      name: newSensorName,
      location: newSensorLocation,
      status: 'active',
      sensors: {
        temperature: { value: 22.0, unit: '°C', threshold: { min: 18, max: 30 } },
        moisture: { value: 60, unit: '%', threshold: { min: 40, max: 80 } },
        soilPH: { value: 6.5, unit: 'pH', threshold: { min: 6.0, max: 7.5 } },
        soilMoisture: { value: 50, unit: '%', threshold: { min: 30, max: 70 } },
        lightIntensity: { value: 800, unit: 'lux', threshold: { min: 500, max: 1200 } },
        nutrients: { value: 2.5, unit: 'ppm', threshold: { min: 2.0, max: 4.0 } }
      }
    };

    setModules(prevModules =>
      prevModules.map(module =>
        module.id === moduleId
          ? {
              ...module,
              sensorModules: [...(module.sensorModules || []), newSensorModule]
            }
          : module
      )
    );

    setNewSensorName('');
    setNewSensorLocation('');
    setShowAddSensorForm(false);
  };

  const refreshData = () => {
    fetchSensorData();
  };

  // Return JSX - same as your original component with minor adjustments for loading & error

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {selectedModuleId && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={onBackToDashboard}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </Button>
          )}
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Live Sensor Data</h2>
            <p className="text-gray-600 mt-1">Real-time monitoring and threshold controls</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            Last updated: {lastUpdated ? lastUpdated.toLocaleTimeString() : 'Loading...'}
          </div>
          <Button onClick={refreshData} variant="outline" size="sm" disabled={loading}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {loading && (
        <div className="text-center text-gray-600 py-6">
          Loading sensor data...
        </div>
      )}

      {error && (
        <div className="text-center text-red-600 py-6">
          Error: {error}
        </div>
      )}

      {!loading && !error && !selectedModuleId && (
        <Card>
          <CardHeader>
            <CardTitle>Filter by Module</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={filterModule} onValueChange={setFilterModule}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Select module" />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-white text-black dark:text-black border border-gray-200 dark:border-gray-700 shadow-md">
                <SelectItem className="hover:bg-gray-300" value="all">All Modules</SelectItem>
                {modules.map(module => (
                  <SelectItem className="hover:bg-gray-300" key={module.id} value={module.id}>
                    {module.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      )}

      {!loading && !error && filteredModules.map((module) => {
        const currentSensorModule = getCurrentSensorModule(module);
        const totalSensors = module.sensorModules?.length || 0;

        return (
          <Card key={module.id} className="border-2 hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-semibold text-gray-800">{module.name}</CardTitle>
                  <p className="text-sm text-gray-500">{module.location} • {module.crop}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge className={`${module.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'} border-0`}>
                    <Activity className="w-4 h-4 mr-1" />
                    {module.status}
                  </Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAddSensorForm(true)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Sensor
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Sensor Module Navigation */}
              {totalSensors > 0 && (
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePrevSensor(module)}
                        disabled={currentSensorIndex === 0}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <div className="text-center">
                        <h3 className="font-semibold text-blue-800">{currentSensorModule?.name}</h3>
                        <div className="flex items-center space-x-1 text-sm text-blue-600">
                          <MapPin className="w-3 h-3" />
                          <span>{currentSensorModule?.location}</span>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleNextSensor(module)}
                        disabled={currentSensorIndex === totalSensors - 1}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={`${getStatusColor(currentSensorModule?.status)} border-0`}>
                        {getStatusIcon(currentSensorModule?.status)}
                        <span className="ml-1 capitalize">{currentSensorModule?.status}</span>
                      </Badge>
                      <span className="text-sm text-blue-600">
                        {currentSensorIndex + 1} of {totalSensors}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Add Sensor Form */}
              {showAddSensorForm && (
                <Card className="mb-6 bg-green-50 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-lg text-green-800">Add New Sensor Module</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="sensor-name">Sensor Module Name</Label>
                      <Input
                        id="sensor-name"
                        value={newSensorName}
                        onChange={(e) => setNewSensorName(e.target.value)}
                        placeholder="e.g., Zone D - West Side"
                      />
                    </div>
                    <div>
                      <Label htmlFor="sensor-location">Location</Label>
                      <Input
                        id="sensor-location"
                        value={newSensorLocation}
                        onChange={(e) => setNewSensorLocation(e.target.value)}
                        placeholder="e.g., West Corner"
                      />
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        onClick={() => addNewSensorModule(module.id)}
                        disabled={!newSensorName.trim() || !newSensorLocation.trim()}
                      >
                        Add Sensor Module
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => setShowAddSensorForm(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Sensor Data */}
              {currentSensorModule && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Object.entries(currentSensorModule.sensors).map(([sensorType, data]) => {
                    const isEditing = editingThreshold === `${module.id}-${currentSensorModule.id}-${sensorType}`;
                    const sensorColor = getSensorColor(data.value, data.threshold);
                    
                    return (
                      <div key={sensorType} className={`p-4 rounded-lg border-2 ${sensorColor} transition-all duration-200`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            {getSensorIcon(sensorType)}
                            <span className="font-medium text-gray-700 capitalize">
                              {formatSensorName(sensorType)}
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingThreshold(isEditing ? null : `${module.id}-${currentSensorModule.id}-${sensorType}`)}
                          >
                            <Settings className="w-4 h-4" />
                          </Button>
                        </div>
                        
                        <div className="text-3xl font-bold text-gray-800 mb-2">
                          {data.value}{data.unit}
                        </div>
                        
                        {isEditing ? (
                          <div className="space-y-3">
                            <div>
                              <label className="text-xs font-medium text-gray-600 mb-1 block">
                                Minimum: {data.threshold.min}{data.unit}
                              </label>
                              <Slider
                                value={[data.threshold.min]}
                                onValueChange={(value) => handleThresholdChange(module.id, currentSensorModule.id, sensorType, 'min', value)}
                                max={data.threshold.max - 1}
                                min={0}
                                step={0.1}
                                className="w-full"
                              />
                            </div>
                            <div>
                              <label className="text-xs font-medium text-gray-600 mb-1 block">
                                Maximum: {data.threshold.max}{data.unit}
                              </label>
                              <Slider
                                value={[data.threshold.max]}
                                onValueChange={(value) => handleThresholdChange(module.id, currentSensorModule.id, sensorType, 'max', value)}
                                max={100}
                                min={data.threshold.min + 1}
                                step={0.1}
                                className="w-full"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="text-sm text-gray-600">
                            Range: {data.threshold.min} - {data.threshold.max}{data.unit}
                            {(data.value < data.threshold.min || data.value > data.threshold.max) && (
                              <div className="text-red-600 font-medium mt-1">
                                ⚠️ Outside normal range
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* No Sensors Message */}
              {(!module.sensorModules || module.sensorModules.length === 0) && (
                <div className="text-center py-8 text-gray-500">
                  <Activity className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium mb-2">No sensor modules found</p>
                  <p className="text-sm">Add a sensor module to start monitoring this greenhouse.</p>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default LiveSensors;
