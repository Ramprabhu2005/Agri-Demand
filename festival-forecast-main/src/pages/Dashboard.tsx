import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Sprout, MapPin, BarChart3, FileDown, TrendingUp, Calendar, Users, Activity } from "lucide-react";
import ProductSelector from "@/components/ProductSelector";
import FestivalCalendar from "@/components/FestivalCalendar";
import FestivalAlerts from "@/components/FestivalAlerts";
import RecommendationCard from "@/components/RecommendationCard";
import { DemandBarChart, DemandTrendChart, RainfallChart } from "@/components/DemandCharts";
import { getProductData, getRecommendation, PRODUCTS, DISTRICTS } from "@/data/agriculturalData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const Dashboard = () => {
  const [selectedProduct, setSelectedProduct] = useState("banana");
  const [selectedDistrict, setSelectedDistrict] = useState("All Districts");

  const data = useMemo(() => getProductData(selectedProduct), [selectedProduct]);
  const recommendation = useMemo(() => getRecommendation(selectedProduct, data), [selectedProduct, data]);
  const product = PRODUCTS.find(p => p.id === selectedProduct)!;

  const totalDemand = data.reduce((s, d) => s + d.demand, 0);
  const avgPrice = Math.round(data.reduce((s, d) => s + d.marketPrice, 0) / data.length);
  const festivalMonths = data.filter(d => d.isFestival).length;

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
              AgriCast Dashboard
            </h1>
            <p className="text-lg text-muted-foreground mt-2">
              Festival-Based Agricultural Demand Forecasting System
            </p>
          </div>
          <Badge variant="secondary" className="text-sm px-4 py-2">
            <Activity className="w-4 h-4 mr-2" />
            Live Data
          </Badge>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            label: "Total Annual Demand", 
            value: `${totalDemand.toLocaleString()} t`, 
            change: "+12.5%",
            icon: BarChart3,
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            borderColor: "border-blue-200"
          },
          { 
            label: "Avg Market Price", 
            value: `₹${avgPrice}/kg`, 
            change: "-2.1%",
            icon: TrendingUp,
            color: "text-green-600",
            bgColor: "bg-green-50",
            borderColor: "border-green-200"
          },
          { 
            label: "Festival Months", 
            value: `${festivalMonths}`, 
            change: "Active",
            icon: Calendar,
            color: "text-orange-600",
            bgColor: "bg-orange-50",
            borderColor: "border-orange-200"
          },
          { 
            label: "Recommendation", 
            value: recommendation.action.charAt(0).toUpperCase() + recommendation.action.slice(1), 
            change: "High Priority",
            icon: Sprout,
            color: "text-purple-600",
            bgColor: "bg-purple-50",
            borderColor: "border-purple-200"
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className={`border-2 ${stat.borderColor} hover:shadow-lg transition-shadow duration-300`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <Badge 
                    variant={stat.change.startsWith('+') ? "default" : stat.change === "Active" ? "secondary" : "destructive"}
                    className="text-xs"
                  >
                    {stat.change}
                  </Badge>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Quick Actions
            </CardTitle>
            <CardDescription>
              Common tasks and shortcuts for your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: "Upload Data", desc: "Add new datasets", icon: "📊" },
                { title: "Train Model", desc: "Improve accuracy", icon: "🤖" },
                { title: "View Reports", desc: "Download insights", icon: "📈" },
                { title: "Analytics", desc: "Deep analysis", icon: "🔍" }
              ].map((action, i) => (
                <div key={action.title} className="p-4 bg-white rounded-lg border cursor-pointer hover:shadow-md transition-shadow">
                  <div className="text-2xl mb-2">{action.icon}</div>
                  <h4 className="font-medium text-sm">{action.title}</h4>
                  <p className="text-xs text-muted-foreground">{action.desc}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Product Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Product Analysis</CardTitle>
            <CardDescription>
              Select a product to view detailed demand forecasting
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProductSelector selected={selectedProduct} onSelect={setSelectedProduct} />
          </CardContent>
        </Card>
      </motion.div>

      {/* Recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <RecommendationCard recommendation={recommendation} />
      </motion.div>

      {/* Charts Section */}
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Demand Analytics</h2>
          <div className="grid lg:grid-cols-2 gap-6">
            <DemandBarChart data={data} productName={product.name} />
            <DemandTrendChart data={data} productName={product.name} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <RainfallChart data={data} />
        </motion.div>
      </div>

      {/* Calendar & Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <h2 className="text-2xl font-semibold mb-4">Festival Insights</h2>
        <div className="grid lg:grid-cols-2 gap-6">
          <FestivalCalendar />
          <FestivalAlerts />
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
