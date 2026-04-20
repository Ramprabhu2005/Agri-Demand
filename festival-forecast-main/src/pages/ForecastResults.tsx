import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Calendar, Download, Filter, BarChart3, LineChart, MapPin, Target, Activity, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart as RechartsBarChart, Bar, Area, AreaChart } from "recharts";

interface ForecastData {
  date: string;
  actual: number;
  predicted: number;
  confidence: number;
  isFestival: boolean;
  festival?: string;
}

interface ForecastMetrics {
  mae: number;
  rmse: number;
  mape: number;
  r2Score: number;
  accuracy: number;
}

const ForecastResults = () => {
  const [selectedProduct, setSelectedProduct] = useState("banana");
  const [selectedDistrict, setSelectedDistrict] = useState("chennai");
  const [forecastPeriod, setForecastPeriod] = useState("30");
  const [confidenceLevel, setConfidenceLevel] = useState("95");

  // Mock forecast data
  const forecastData = useMemo(() => {
    const data: ForecastData[] = [];
    const today = new Date();
    
    for (let i = 0; i < parseInt(forecastPeriod); i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      
      const baseDemand = 200 + Math.sin(i / 7) * 50;
      const seasonalFactor = 1 + Math.sin(i / 30) * 0.3;
      const festivalFactor = i % 15 === 0 ? 1.8 : 1;
      
      const predicted = Math.round(baseDemand * seasonalFactor * festivalFactor);
      const actual = i < 7 ? Math.round(predicted * (0.9 + Math.random() * 0.2)) : null;
      
      data.push({
        date: date.toISOString().split('T')[0],
        actual: actual || predicted,
        predicted,
        confidence: 85 + Math.random() * 10,
        isFestival: i % 15 === 0,
        festival: i % 15 === 0 ? "Pongal" : undefined
      });
    }
    
    return data;
  }, [forecastPeriod]);

  const metrics: ForecastMetrics = {
    mae: 12.5,
    rmse: 18.3,
    mape: 8.2,
    r2Score: 0.89,
    accuracy: 91.8
  };

  const products = [
    { value: "banana", label: "Banana" },
    { value: "rice", label: "Rice" },
    { value: "coconut", label: "Coconut" },
    { value: "mango", label: "Mango" }
  ];

  const districts = [
    { value: "chennai", label: "Chennai" },
    { value: "coimbatore", label: "Coimbatore" },
    { value: "madurai", label: "Madurai" },
    { value: "trichy", label: "Trichy" }
  ];

  const downloadForecast = (format: 'csv' | 'json' | 'pdf') => {
    console.log(`Downloading forecast as ${format}`);
  };

  const chartData = forecastData.map(item => ({
    ...item,
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Forecast Results
            </h1>
            <p className="text-lg text-muted-foreground mt-2">
              Advanced demand forecasting with confidence intervals
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="default" className="px-3 py-1">
              <Activity className="w-4 h-4 mr-2" />
              Live Forecast
            </Badge>
            <Badge variant="outline" className="px-3 py-1">
              <Target className="w-4 h-4 mr-2" />
              {metrics.accuracy}% Accuracy
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Key Performance Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: "Accuracy", value: `${metrics.accuracy}%`, color: "text-green-600", bgColor: "bg-green-50", icon: Target },
            { label: "MAE", value: metrics.mae, color: "text-blue-600", bgColor: "bg-blue-50", icon: BarChart3 },
            { label: "RMSE", value: metrics.rmse, color: "text-orange-600", bgColor: "bg-orange-50", icon: TrendingUp },
            { label: "MAPE", value: `${metrics.mape}%`, color: "text-purple-600", bgColor: "bg-purple-50", icon: LineChart },
            { label: "R² Score", value: metrics.r2Score, color: "text-red-600", bgColor: "bg-red-50", icon: Activity }
          ].map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="border-2 border-slate-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className={`p-2 rounded-lg ${metric.bgColor} mb-3`}>
                    <metric.icon className={`w-4 h-4 ${metric.color}`} />
                  </div>
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                  <p className={`text-xl font-bold ${metric.color}`}>{metric.value}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Forecast Parameters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Product</label>
                <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map(product => (
                      <SelectItem key={product.value} value={product.value}>
                        {product.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">District</label>
                <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {districts.map(district => (
                      <SelectItem key={district.value} value={district.value}>
                        {district.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Forecast Period</label>
                <Select value={forecastPeriod} onValueChange={setForecastPeriod}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">7 Days</SelectItem>
                    <SelectItem value="30">30 Days</SelectItem>
                    <SelectItem value="90">90 Days</SelectItem>
                    <SelectItem value="365">1 Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Confidence Level</label>
                <Select value={confidenceLevel} onValueChange={setConfidenceLevel}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="90">90%</SelectItem>
                    <SelectItem value="95">95%</SelectItem>
                    <SelectItem value="99">99%</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Tabs defaultValue="line" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="line">Line Chart</TabsTrigger>
              <TabsTrigger value="bar">Bar Chart</TabsTrigger>
              <TabsTrigger value="area">Area Chart</TabsTrigger>
              <TabsTrigger value="table">Data Table</TabsTrigger>
            </TabsList>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => downloadForecast('csv')}>
                <Download className="h-4 w-4 mr-2" />
                CSV
              </Button>
              <Button variant="outline" size="sm" onClick={() => downloadForecast('json')}>
                <Download className="h-4 w-4 mr-2" />
                JSON
              </Button>
              <Button variant="outline" size="sm" onClick={() => downloadForecast('pdf')}>
                <Download className="h-4 w-4 mr-2" />
                PDF
              </Button>
            </div>
          </div>

          <TabsContent value="line">
            <Card className="border-2 border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChart className="h-5 w-5" />
                  Demand Forecast - Line Chart
                </CardTitle>
                <CardDescription>
                  Predicted vs Actual demand over time with confidence intervals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <RechartsLineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="actual" 
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      name="Actual Demand"
                      dot={{ fill: '#3b82f6', r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="predicted" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      strokeDasharray="5 5"
                      name="Predicted Demand"
                      dot={{ fill: '#10b981', r: 4 }}
                    />
                  </RechartsLineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bar">
            <Card className="border-2 border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Demand Forecast - Bar Chart
                </CardTitle>
                <CardDescription>
                  Comparison of predicted and actual demand values
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <RechartsBarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="actual" fill="#3b82f6" name="Actual Demand" />
                    <Bar dataKey="predicted" fill="#10b981" name="Predicted Demand" />
                  </RechartsBarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="area">
            <Card className="border-2 border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Demand Forecast - Area Chart
                </CardTitle>
                <CardDescription>
                  Demand trends with confidence intervals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="predicted"
                      stroke="#10b981"
                      fill="#10b981"
                      fillOpacity={0.6}
                      name="Predicted Demand"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="table">
            <Card className="border-2 border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Forecast Data Table
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b bg-slate-50">
                        <th className="text-left p-3 font-medium">Date</th>
                        <th className="text-left p-3 font-medium">Actual</th>
                        <th className="text-left p-3 font-medium">Predicted</th>
                        <th className="text-left p-3 font-medium">Confidence</th>
                        <th className="text-left p-3 font-medium">Festival</th>
                      </tr>
                    </thead>
                    <tbody>
                      {forecastData.slice(0, 10).map((item, index) => (
                        <tr key={index} className="border-b hover:bg-slate-50">
                          <td className="p-3 font-medium">{item.date}</td>
                          <td className="p-3">{item.actual}t</td>
                          <td className="p-3">{item.predicted}t</td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <Progress value={item.confidence} className="w-16 h-2" />
                              <span className="text-xs">{item.confidence.toFixed(1)}%</span>
                            </div>
                          </td>
                          <td className="p-3">
                            {item.isFestival && (
                              <Badge variant="secondary">{item.festival}</Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
};

export default ForecastResults;
