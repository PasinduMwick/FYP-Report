import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Analytics = () => {
  const [modules, setModules] = useState([]);
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState('temperature');
  const [timeRange, setTimeRange] = useState('24h');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch sensor data from API and parse it into the module format
  const fetchSensorData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('https://8j84zathh0.execute-api.ap-south-1.amazonaws.com/sensor-data');
      if (!res.ok) throw new Error(`API Error: ${res.statusText}`);
      const data = await res.json();

      // Parse API data to module array structure with sensorModules inside
      const parsedModules = Object.entries(data).map(([moduleId, sensorsArray]) => {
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

          const mapSensor = (key, unit) => {
            if (sensor[key] !== undefined) {
              sensorModule.sensors[key] = {
                value: Number(sensor[key]),
                unit
              };
            }
          };
          mapSensor('temperature', '°C');
          mapSensor('humidity', '%');
          mapSensor('soilMoisture', '%');
          mapSensor('soilPH', 'pH');
          mapSensor('lightIntensity', 'lux');
          mapSensor('nutrients', 'ppm');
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

      setModules(parsedModules);
      if (!selectedModule && parsedModules.length > 0) {
        setSelectedModule(parsedModules[0].id);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSensorData();
    const interval = setInterval(fetchSensorData, 500000); // Refresh every 500 sec
    return () => clearInterval(interval);
  }, []);

  // Generate trend data mock (you can replace with real time series API data if available)
  const generateTrendData = () => {
    const hours = Array.from({ length: 24 }, (_, i) => {
      const hour = i;
      const temp = 20 + Math.sin(i * 0.3) * 5 + Math.random() * 2;
      const humidity = 50 + Math.cos(i * 0.2) * 15 + Math.random() * 3;
      const soilMoisture = 40 + Math.sin(i * 0.4) * 10 + Math.random() * 2;
      return {
        time: `${hour.toString().padStart(2, '0')}:00`,
        temperature: parseFloat(temp.toFixed(1)),
        humidity: parseFloat(humidity.toFixed(1)),
        soilMoisture: parseFloat(soilMoisture.toFixed(1)),
        soilPH: parseFloat((6.5 + Math.sin(i * 0.1) * 0.5).toFixed(1)),
        lightIntensity: i < 6 || i > 18 ? 0 : parseFloat((800 + Math.sin(i * 0.5) * 200).toFixed(0)),
        nutrients: parseFloat((2.5 + Math.sin(i * 0.2) * 0.5).toFixed(1))
      };
    });
    return hours;
  };
  const trendData = generateTrendData();

  // Status distribution from real modules
  const statusData = [
    { name: 'Active', value: modules.filter(m => m.status === 'active').length, color: '#10B981' },
    { name: 'Warning', value: modules.filter(m => m.status === 'warning').length, color: '#F59E0B' },
    { name: 'Critical', value: modules.filter(m => m.status === 'critical').length, color: '#EF4444' }
  ];

  // Average sensor values per module for bar chart
  const sensorComparisonData = modules.map(module => {
    if (!module.sensorModules || module.sensorModules.length === 0) {
      return {
        name: module.name,
        temperature: 0,
        humidity: 0,
        soilMoisture: 0,
        soilPH: 0
      };
    }

    const totals = module.sensorModules.reduce((acc, sm) => {
      acc.temperature += sm.sensors.temperature?.value || 0;
      acc.humidity += sm.sensors.humidity?.value || 0;
      acc.soilMoisture += sm.sensors.soilMoisture?.value || 0;
      acc.soilPH += sm.sensors.soilPH?.value || 0;
      return acc;
    }, { temperature: 0, humidity: 0, soilMoisture: 0, soilPH: 0 });

    const count = module.sensorModules.length;
    return {
      name: module.name,
      temperature: parseFloat((totals.temperature / count).toFixed(1)),
      humidity: parseFloat((totals.humidity / count).toFixed(1)),
      soilMoisture: parseFloat((totals.soilMoisture / count).toFixed(1)),
      soilPH: parseFloat((totals.soilPH / count).toFixed(1))
    };
  });

  const getMetricUnit = (metric) => {
    switch (metric) {
      case 'temperature': return '°C';
      case 'humidity': return '%';
      case 'soilMoisture': return '%';
      case 'soilPH': return 'pH';
      case 'lightIntensity': return 'lux';
      case 'nutrients': return 'ppm';
      default: return '';
    }
  };

  const getMetricColor = (metric) => {
    switch (metric) {
      case 'temperature': return '#EF4444';
      case 'humidity': return '#3B82F6';
      case 'soilMoisture': return '#10B981';
      case 'soilPH': return '#8B5CF6';
      case 'lightIntensity': return '#F59E0B';
      case 'nutrients': return '#EC4899';
      default: return '#6B7280';
    }
  };

  if (loading) return <div className="p-6 text-center">Loading sensor data...</div>;
  if (error) return <div className="p-6 text-center text-red-600">Error: {error}</div>;
  if (modules.length === 0) return <div className="p-6 text-center">No sensor data available</div>;

  const selectedModuleData = modules.find(m => m.id === selectedModule) || modules[0];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Analytics Dashboard</h2>
          <p className="text-gray-600 mt-1">Visualize trends and patterns in your sensor data</p>
        </div>
        <div className="flex items-center space-x-4">
          <Select value={selectedModuleData.id} onValueChange={setSelectedModule}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select module" />
            </SelectTrigger>
            <SelectContent>
              {modules.map(module => (
                <SelectItem key={module.id} value={module.id}>
                  {module.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">24 Hours</SelectItem>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Metric Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select Metric to Analyze</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {['temperature', 'humidity', 'soilMoisture', 'soilPH', 'lightIntensity', 'nutrients'].map(metric => (
              <Button
                key={metric}
                variant={selectedMetric === metric ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedMetric(metric)}
                className={`capitalize ${
                  selectedMetric === metric ? 'bg-gray-900 text-white dark:bg-gray-800 dark:text-white' : ''
                }`}
              >
                {metric.replace(/([A-Z])/g, ' $1').trim()}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle>
            {selectedMetric.replace(/([A-Z])/g, ' $1').trim()} Trend - {selectedModuleData.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip
                labelFormatter={(label) => `Time: ${label}`}
                formatter={(value) => [`${value}${getMetricUnit(selectedMetric)}`, selectedMetric]}
              />
              <Line
                type="monotone"
                dataKey={selectedMetric}
                stroke={getMetricColor(selectedMetric)}
                strokeWidth={2}
                dot={{ fill: getMetricColor(selectedMetric), strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Module Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Module Comparison (Average Values)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sensorComparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="temperature" fill="#EF4444" name="Temperature (°C)" />
                <Bar dataKey="humidity" fill="#3B82F6" name="Humidity (%)" />
                <Bar dataKey="soilMoisture" fill="#10B981" name="Soil Moisture (%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Summary Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {modules.map(module => {
              let avgTemp = 0, avgHumidity = 0, avgPH = 0;
              if (module.sensorModules && module.sensorModules.length > 0) {
                const totals = module.sensorModules.reduce((acc, sm) => {
                  acc.temperature += sm.sensors.temperature?.value || 0;
                  acc.humidity += sm.sensors.humidity?.value || 0;
                  acc.soilPH += sm.sensors.soilPH?.value || 0;
                  return acc;
                }, { temperature: 0, humidity: 0, soilPH: 0 });

                const count = module.sensorModules.length;
                avgTemp = (totals.temperature / count).toFixed(1);
                avgHumidity = (totals.humidity / count).toFixed(1);
                avgPH = (totals.soilPH / count).toFixed(1);
              }

              return (
                <div key={module.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-800">{module.name}</h3>
                    <Badge className={`${module.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'} border-0`}>
                      {module.status}
                    </Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Temp:</span>
                      <span className="font-medium">{avgTemp}°C</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Humidity:</span>
                      <span className="font-medium">{avgHumidity}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Soil pH:</span>
                      <span className="font-medium">{avgPH}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sensors:</span>
                      <span className="font-medium">{module.sensorModules?.length || 0}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;
