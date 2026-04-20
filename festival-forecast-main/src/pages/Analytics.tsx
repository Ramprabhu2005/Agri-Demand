import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, PieChart, Activity, Filter, Download, Calendar, MapPin, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  LineChart as RechartsLineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  BarChart as RechartsBarChart, 
  Bar, 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";

const Analytics = () => {
  const [selectedProduct, setSelectedProduct] = useState("all");
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [selectedTimeRange, setSelectedTimeRange] = useState("last30days");
  const [selectedMetric, setSelectedMetric] = useState("demand");

  // Mock data for various charts
  const demandTrendData = useMemo(() => {
    const data = [];
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - (30 - i));
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        demand: 200 + Math.sin(i / 5) * 50 + Math.random() * 30,
        price: 45 + Math.sin(i / 7) * 10 + Math.random() * 5,
        festival: i % 7 === 0 ? 1.5 : 1
      });
    }
    return data;
  }, []);

  const productPerformanceData = [
    { name: "Banana", demand: 2800, growth: 12.5, accuracy: 92, marketShare: 35 },
    { name: "Rice", demand: 3200, growth: 8.3, accuracy: 88, marketShare: 40 },
    { name: "Coconut", demand: 1800, growth: 15.2, accuracy: 94, marketShare: 22 },
    { name: "Mango", demand: 1200, growth: -5.1, accuracy: 86, marketShare: 15 },
    { name: "Vegetables", demand: 2400, growth: 10.8, accuracy: 90, marketShare: 30 }
  ];

  const districtDemandData = [
    { district: "Chennai", demand: 3500, growth: 14.2, forecast: 3800 },
    { district: "Coimbatore", demand: 2800, growth: 9.8, forecast: 3000 },
    { district: "Madurai", demand: 2200, growth: 11.5, forecast: 2400 },
    { district: "Trichy", demand: 1900, growth: 7.3, forecast: 2000 },
    { district: "Salem", demand: 1600, growth: 12.1, forecast: 1800 }
  ];

  const festivalImpactData = [
    { festival: "Pongal", impact: 1.8, demand: 450, category: "Major" },
    { festival: "Diwali", impact: 1.6, demand: 380, category: "Major" },
    { festival: "Navaratri", impact: 1.4, demand: 320, category: "Moderate" },
    { festival: "Tamil New Year", impact: 1.3, demand: 290, category: "Moderate" },
    { festival: "Krishna Jayanthi", impact: 1.2, demand: 260, category: "Minor" }
  ];

  const accuracyMetricsData = [
    { metric: "MAE", value: 12.5, benchmark: 15, status: "good" },
    { metric: "RMSE", value: 18.3, benchmark: 20, status: "good" },
    { metric: "MAPE", value: 8.2, benchmark: 10, status: "good" },
    { metric: "R² Score", value: 0.89, benchmark: 0.85, status: "excellent" },
    { metric: "Accuracy", value: 91.8, benchmark: 90, status: "excellent" }
  ];

  const seasonalPatternData = [
    { month: "Jan", demand: 220, festival: 1.8 },
    { month: "Feb", demand: 180, festival: 1.0 },
    { month: "Mar", demand: 200, festival: 1.2 },
    { month: "Apr", demand: 240, festival: 1.4 },
    { month: "May", demand: 190, festival: 1.0 },
    { month: "Jun", demand: 210, festival: 1.1 },
    { month: "Jul", demand: 230, festival: 1.3 },
    { month: "Aug", demand: 200, festival: 1.0 },
    { month: "Sep", demand: 220, festival: 1.2 },
    { month: "Oct", demand: 260, festival: 1.6 },
    { month: "Nov", demand: 240, festival: 1.4 },
    { month: "Dec", demand: 280, festival: 1.8 }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  const products = [
    { value: "all", label: "All Products" },
    { value: "banana", label: "Banana" },
    { value: "rice", label: "Rice" },
    { value: "coconut", label: "Coconut" },
    { value: "mango", label: "Mango" }
  ];

  const districts = [
    { value: "all", label: "All Districts" },
    { value: "chennai", label: "Chennai" },
    { value: "coimbatore", label: "Coimbatore" },
    { value: "madurai", label: "Madurai" },
    { value: "trichy", label: "Trichy" }
  ];

  const timeRanges = [
    { value: "last7days", label: "Last 7 Days" },
    { value: "last30days", label: "Last 30 Days" },
    { value: "last90days", label: "Last 90 Days" },
    { value: "lastyear", label: "Last Year" }
  ];

  const metrics = [
    { value: "demand", label: "Demand Volume" },
    { value: "price", label: "Market Price" },
    { value: "accuracy", label: "Forecast Accuracy" },
    { value: "growth", label: "Growth Rate" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-600';
      case 'good': return 'text-blue-600';
      case 'moderate': return 'text-yellow-600';
      case 'poor': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const exportAnalytics = (format: 'csv' | 'json' | 'pdf') => {
    console.log(`Exporting analytics as ${format}`);
    // Implement export logic
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">
          Comprehensive analysis of demand patterns, model performance, and market insights
        </p>
      </motion.div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Analytics Filters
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
              <label className="text-sm font-medium">Time Range</label>
              <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {timeRanges.map(range => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Primary Metric</label>
              <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {metrics.map(metric => (
                    <SelectItem key={metric.value} value={metric.value}>
                      {metric.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-blue-600">2,847t</div>
            <div className="text-sm text-muted-foreground">Avg Daily Demand</div>
            <div className="text-xs text-green-600 mt-1">↑ 12.5% from last month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">91.8%</div>
            <div className="text-sm text-muted-foreground">Forecast Accuracy</div>
            <div className="text-xs text-green-600 mt-1">↑ 3.2% improvement</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-orange-600">₹48.5</div>
            <div className="text-sm text-muted-foreground">Avg Price/kg</div>
            <div className="text-xs text-red-600 mt-1">↓ 2.1% from last week</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-purple-600">1.8x</div>
            <div className="text-sm text-muted-foreground">Festival Impact</div>
            <div className="text-xs text-blue-600 mt-1">Pongal season active</div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts */}
      <Tabs defaultValue="trends" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="trends">Demand Trends</TabsTrigger>
            <TabsTrigger value="performance">Product Performance</TabsTrigger>
            <TabsTrigger value="districts">District Analysis</TabsTrigger>
            <TabsTrigger value="festivals">Festival Impact</TabsTrigger>
            <TabsTrigger value="accuracy">Model Accuracy</TabsTrigger>
            <TabsTrigger value="seasonal">Seasonal Patterns</TabsTrigger>
          </TabsList>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => exportAnalytics('csv')}>
              <Download className="h-4 w-4 mr-2" />
              CSV
            </Button>
            <Button variant="outline" size="sm" onClick={() => exportAnalytics('pdf')}>
              <Download className="h-4 w-4 mr-2" />
              PDF
            </Button>
          </div>
        </div>

        <TabsContent value="trends">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Demand & Price Trends
              </CardTitle>
              <CardDescription>
                Historical demand and price patterns over the selected period
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={demandTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="demand"
                    stroke="#8884d8"
                    fill="#8884d8"
                    fillOpacity={0.6}
                    name="Demand (tons)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="price"
                    stroke="#82ca9d"
                    strokeWidth={2}
                    name="Price (₹/kg)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Product Performance Analysis
              </CardTitle>
              <CardDescription>
                Comparative performance metrics across different products
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RechartsBarChart data={productPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="demand" fill="#8884d8" name="Demand (tons)" />
                  <Bar dataKey="growth" fill="#82ca9d" name="Growth (%)" />
                  <Bar dataKey="accuracy" fill="#ffc658" name="Accuracy (%)" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="districts">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                District-wise Demand Analysis
              </CardTitle>
              <CardDescription>
                Demand distribution and growth patterns across districts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RechartsBarChart data={districtDemandData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="district" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="demand" fill="#8884d8" name="Current Demand" />
                  <Bar dataKey="forecast" fill="#82ca9d" name="Forecast Demand" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="festivals">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Festival Impact Analysis
              </CardTitle>
              <CardDescription>
                How different festivals affect agricultural demand
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RechartsBarChart data={festivalImpactData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="festival" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="impact" fill="#ff7c7c" name="Impact Multiplier" />
                  <Bar dataKey="demand" fill="#8884d8" name="Demand (tons)" />
                </RechartsBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accuracy">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Model Accuracy Metrics
              </CardTitle>
              <CardDescription>
                Performance metrics compared to industry benchmarks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {accuracyMetricsData.map((metric) => (
                  <div key={metric.metric} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{metric.metric}</span>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${getStatusColor(metric.status)}`}>
                          {metric.value}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          (Benchmark: {metric.benchmark})
                        </span>
                      </div>
                    </div>
                    <div className="relative">
                      <Progress 
                        value={(metric.value / metric.benchmark) * 100} 
                        className="h-2"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs text-muted-foreground bg-background px-1">
                          {metric.status === 'excellent' ? 'Excellent' : 
                           metric.status === 'good' ? 'Good' : 'Needs Improvement'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="seasonal">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Seasonal Demand Patterns
              </CardTitle>
              <CardDescription>
                Monthly demand patterns and festival effects throughout the year
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RechartsLineChart data={seasonalPatternData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="demand"
                    stroke="#8884d8"
                    strokeWidth={2}
                    name="Base Demand"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="festival"
                    stroke="#ff7c7c"
                    strokeWidth={2}
                    name="Festival Multiplier"
                  />
                </RechartsLineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;
