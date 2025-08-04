"use client"
import { Sidebar } from "./sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import {
  FileText,
  Download,
  Calendar,
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Target,
  Mail,
  Phone,
  Eye,
  Clock,
} from "lucide-react"

const reports = [
  {
    id: 1,
    name: "Monthly Sales Report",
    description: "Comprehensive sales performance analysis",
    type: "Sales",
    frequency: "Monthly",
    lastGenerated: "2024-01-15",
    status: "ready",
    size: "2.4 MB",
  },
  {
    id: 2,
    name: "Lead Generation Analysis",
    description: "Lead sources and conversion tracking",
    type: "Marketing",
    frequency: "Weekly",
    lastGenerated: "2024-01-22",
    status: "ready",
    size: "1.8 MB",
  },
  {
    id: 3,
    name: "Website Traffic Report",
    description: "Visitor analytics and behavior insights",
    type: "Analytics",
    frequency: "Weekly",
    lastGenerated: "2024-01-20",
    status: "generating",
    size: "3.1 MB",
  },
  {
    id: 4,
    name: "ROI Dashboard",
    description: "Return on investment across all channels",
    type: "Financial",
    frequency: "Monthly",
    lastGenerated: "2024-01-10",
    status: "ready",
    size: "1.2 MB",
  },
]

const metrics = [
  {
    name: "Total Revenue",
    value: "$142,500",
    change: "+12%",
    trend: "up",
    icon: DollarSign,
  },
  {
    name: "New Leads",
    value: "89",
    change: "+8%",
    trend: "up",
    icon: Users,
  },
  {
    name: "Conversion Rate",
    value: "4.2%",
    change: "+0.8%",
    trend: "up",
    icon: Target,
  },
  {
    name: "Website Visitors",
    value: "12,450",
    change: "+15%",
    trend: "up",
    icon: Eye,
  },
]

export function Reporting() {
  const { toast } = useToast()

  const handleDownloadReport = (reportName: string) => {
    toast({
      title: "Download Started",
      description: `${reportName} is being downloaded`,
    })
  }

  const handleGenerateReport = (reportName: string) => {
    toast({
      title: "Report Generation Started",
      description: `${reportName} is being generated`,
    })
  }

  const handleScheduleReport = () => {
    toast({
      title: "Schedule Report",
      description: "Report scheduling form would open here",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ready":
        return "bg-green-100 text-green-800"
      case "generating":
        return "bg-yellow-100 text-yellow-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Sales":
        return "bg-blue-100 text-blue-800"
      case "Marketing":
        return "bg-purple-100 text-purple-800"
      case "Analytics":
        return "bg-green-100 text-green-800"
      case "Financial":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 lg:ml-64">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Reporting</h1>
                <p className="text-gray-600 mt-2">Generate and download comprehensive business reports</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={handleScheduleReport}>
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Report
                </Button>
                <Button onClick={() => handleGenerateReport("Custom Report")}>
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics.map((metric, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
                  <metric.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className="flex items-center space-x-1">
                    <TrendingUp className={`h-3 w-3 ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`} />
                    <p className={`text-xs ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                      {metric.change} from last month
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Available Reports */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Available Reports</CardTitle>
                  <CardDescription>Download or generate business reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reports.map((report) => (
                      <div
                        key={report.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <FileText className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{report.name}</h4>
                            <p className="text-sm text-gray-600">{report.description}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge className={getTypeColor(report.type)}>{report.type}</Badge>
                              <span className="text-xs text-gray-500">{report.frequency}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                            <p className="text-xs text-gray-600 mt-1">Last: {report.lastGenerated}</p>
                            <p className="text-xs text-gray-500">{report.size}</p>
                          </div>
                          <div className="flex space-x-2">
                            {report.status === "ready" ? (
                              <Button size="sm" onClick={() => handleDownloadReport(report.name)}>
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                            ) : (
                              <Button size="sm" variant="outline" onClick={() => handleGenerateReport(report.name)}>
                                <BarChart3 className="h-4 w-4 mr-2" />
                                Generate
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                  <CardDescription>This month's highlights</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <Mail className="h-4 w-4 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Email Campaigns</p>
                          <p className="text-xs text-gray-600">24 sent</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold">68% open rate</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Phone className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Sales Calls</p>
                          <p className="text-xs text-gray-600">156 made</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold">42% success</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                          <Eye className="h-4 w-4 text-purple-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Page Views</p>
                          <p className="text-xs text-gray-600">45,230 total</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold">+15% growth</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                          <Clock className="h-4 w-4 text-orange-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Avg. Session</p>
                          <p className="text-xs text-gray-600">5m 42s</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold">+1m 12s</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
