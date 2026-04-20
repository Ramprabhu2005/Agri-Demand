import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Calendar, Filter, Eye, BarChart3, TrendingUp, FileDown, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";

interface Report {
  id: string;
  name: string;
  type: 'forecast' | 'analytics' | 'summary' | 'custom';
  description: string;
  generatedAt: string;
  size: string;
  format: 'pdf' | 'excel' | 'csv';
  status: 'ready' | 'generating' | 'scheduled';
}

const Reports = () => {
  const [selectedReportType, setSelectedReportType] = useState("all");
  const [selectedTimeRange, setSelectedTimeRange] = useState("last30days");
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [selectedDistricts, setSelectedDistricts] = useState<string[]>([]);

  const reports: Report[] = [
    {
      id: "1",
      name: "Monthly Demand Forecast Report",
      type: "forecast",
      description: "Comprehensive demand forecast for the next 30 days including festival impacts",
      generatedAt: "2024-01-15T10:30:00Z",
      size: "2.4 MB",
      format: "pdf",
      status: "ready"
    },
    {
      id: "2",
      name: "Q4 2023 Analytics Summary",
      type: "analytics",
      description: "Detailed analysis of demand patterns and model performance for Q4 2023",
      generatedAt: "2024-01-10T14:20:00Z",
      size: "1.8 MB",
      format: "excel",
      status: "ready"
    },
    {
      id: "3",
      name: "Festival Impact Analysis",
      type: "custom",
      description: "Analysis of festival effects on agricultural demand across Tamil Nadu",
      generatedAt: "2024-01-08T09:15:00Z",
      size: "3.1 MB",
      format: "pdf",
      status: "ready"
    },
    {
      id: "4",
      name: "Weekly Performance Report",
      type: "summary",
      description: "Weekly summary of model performance and forecast accuracy",
      generatedAt: "2024-01-05T16:45:00Z",
      size: "856 KB",
      format: "csv",
      status: "generating"
    }
  ];

  const products = [
    { id: "banana", label: "Banana" },
    { id: "rice", label: "Rice" },
    { id: "coconut", label: "Coconut" },
    { id: "mango", label: "Mango" },
    { id: "vegetables", label: "Vegetables" }
  ];

  const districts = [
    { id: "chennai", label: "Chennai" },
    { id: "coimbatore", label: "Coimbatore" },
    { id: "madurai", label: "Madurai" },
    { id: "trichy", label: "Trichy" },
    { id: "salem", label: "Salem" }
  ];

  const reportTypes = [
    { value: "all", label: "All Reports" },
    { value: "forecast", label: "Forecast Reports" },
    { value: "analytics", label: "Analytics Reports" },
    { value: "summary", label: "Summary Reports" },
    { value: "custom", label: "Custom Reports" }
  ];

  const timeRanges = [
    { value: "last7days", label: "Last 7 Days" },
    { value: "last30days", label: "Last 30 Days" },
    { value: "last90days", label: "Last 90 Days" },
    { value: "lastyear", label: "Last Year" },
    { value: "custom", label: "Custom Range" }
  ];

  const downloadReport = (reportId: string, format: string) => {
    console.log(`Downloading report ${reportId} as ${format}`);
    // Implement download logic
  };

  const generateReport = (type: string) => {
    console.log(`Generating ${type} report`);
    // Implement report generation logic
  };

  const filteredReports = reports.filter(report => {
    if (selectedReportType !== "all" && report.type !== selectedReportType) {
      return false;
    }
    return true;
  });

  const getReportTypeColor = (type: string) => {
    switch (type) {
      case 'forecast': return 'bg-blue-100 text-blue-800';
      case 'analytics': return 'bg-green-100 text-green-800';
      case 'summary': return 'bg-yellow-100 text-yellow-800';
      case 'custom': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'pdf': return '📄';
      case 'excel': return '📊';
      case 'csv': return '📋';
      default: return '📄';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold">Reports</h1>
        <p className="text-muted-foreground">
          Generate, view, and download comprehensive forecasting reports
        </p>
      </motion.div>

      <Tabs defaultValue="library" className="space-y-6">
        <TabsList>
          <TabsTrigger value="library">Report Library</TabsTrigger>
          <TabsTrigger value="generate">Generate Report</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="library" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filter Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Report Type</Label>
                  <Select value={selectedReportType} onValueChange={setSelectedReportType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {reportTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Time Range</Label>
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
                  <Label>Actions</Label>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </Button>
                    <Button variant="outline" size="sm">
                      <Printer className="h-4 w-4 mr-2" />
                      Print
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reports Grid */}
          <div className="grid gap-4">
            {filteredReports.map((report) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{getFormatIcon(report.format)}</span>
                          <div>
                            <h3 className="font-semibold">{report.name}</h3>
                            <p className="text-sm text-muted-foreground">{report.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(report.generatedAt).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <FileDown className="h-4 w-4" />
                            {report.size}
                          </div>
                          <Badge className={getReportTypeColor(report.type)}>
                            {report.type}
                          </Badge>
                          {report.status === 'generating' && (
                            <Badge variant="secondary">Generating...</Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {report.status === 'ready' ? (
                          <>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              Preview
                            </Button>
                            <Button 
                              size="sm"
                              onClick={() => downloadReport(report.id, report.format)}
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </Button>
                          </>
                        ) : (
                          <div className="w-32">
                            <Progress value={75} className="h-2" />
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="generate" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Report Configuration */}
            <Card>
              <CardHeader>
                <CardTitle>Report Configuration</CardTitle>
                <CardDescription>
                  Configure your custom report parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Report Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="forecast">Demand Forecast Report</SelectItem>
                      <SelectItem value="analytics">Analytics Report</SelectItem>
                      <SelectItem value="performance">Model Performance Report</SelectItem>
                      <SelectItem value="festival">Festival Impact Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Time Period</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="yearly">Yearly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Output Format</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF Report</SelectItem>
                      <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                      <SelectItem value="csv">CSV Data</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>Include Products</Label>
                  {products.map((product) => (
                    <div key={product.id} className="flex items-center space-x-2">
                      <Checkbox 
                        id={product.id}
                        checked={selectedProducts.includes(product.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedProducts([...selectedProducts, product.id]);
                          } else {
                            setSelectedProducts(selectedProducts.filter(id => id !== product.id));
                          }
                        }}
                      />
                      <Label htmlFor={product.id} className="text-sm font-normal">
                        {product.label}
                      </Label>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <Label>Include Districts</Label>
                  {districts.map((district) => (
                    <div key={district.id} className="flex items-center space-x-2">
                      <Checkbox 
                        id={district.id}
                        checked={selectedDistricts.includes(district.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedDistricts([...selectedDistricts, district.id]);
                          } else {
                            setSelectedDistricts(selectedDistricts.filter(id => id !== district.id));
                          }
                        }}
                      />
                      <Label htmlFor={district.id} className="text-sm font-normal">
                        {district.label}
                      </Label>
                    </div>
                  ))}
                </div>

                <Button className="w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>

            {/* Report Templates */}
            <Card>
              <CardHeader>
                <CardTitle>Report Templates</CardTitle>
                <CardDescription>
                  Quick-start with pre-configured report templates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    title: "Monthly Executive Summary",
                    description: "High-level overview for stakeholders",
                    icon: BarChart3,
                    format: "PDF"
                  },
                  {
                    title: "Detailed Analytics Report",
                    description: "Comprehensive analysis with charts",
                    icon: TrendingUp,
                    format: "Excel"
                  },
                  {
                    title: "Quick Forecast Summary",
                    description: "Brief forecast overview",
                    icon: FileText,
                    format: "PDF"
                  }
                ].map((template, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <template.icon className="h-8 w-8 text-muted-foreground" />
                      <div>
                        <h4 className="font-medium">{template.title}</h4>
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{template.format}</Badge>
                      <Button size="sm" variant="outline">
                        Use Template
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="scheduled">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>
                Manage your automated report generation schedule
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="mx-auto h-12 w-12 mb-4" />
                <p>No scheduled reports configured</p>
                <Button className="mt-4">Schedule First Report</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;
