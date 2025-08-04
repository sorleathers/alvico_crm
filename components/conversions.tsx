"use client"
import { Sidebar } from "./sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { TrendingUp, Target, Users, DollarSign, Phone, Mail, Calendar, Filter, Download, RefreshCw } from "lucide-react"

const conversions = [
  {
    id: 1,
    source: "Google Ads",
    campaign: "Software Solutions Q1",
    conversions: 24,
    value: 48000,
    rate: "3.2%",
    cost: 1500,
    roi: "3100%",
    type: "form_submission",
  },
  {
    id: 2,
    source: "LinkedIn Ads",
    campaign: "B2B Lead Generation",
    conversions: 18,
    value: 36000,
    rate: "5.8%",
    cost: 1200,
    roi: "2900%",
    type: "phone_call",
  },
  {
    id: 3,
    source: "Organic Search",
    campaign: "SEO Traffic",
    conversions: 31,
    value: 62000,
    rate: "2.1%",
    cost: 0,
    roi: "∞",
    type: "form_submission",
  },
  {
    id: 4,
    source: "Email Marketing",
    campaign: "Newsletter Campaign",
    conversions: 12,
    value: 24000,
    rate: "8.4%",
    cost: 300,
    roi: "7900%",
    type: "meeting_booked",
  },
]

const recentConversions = [
  {
    id: 1,
    company: "TechCorp Solutions",
    contact: "Sarah Johnson",
    source: "Google Ads",
    type: "Form Submission",
    value: 2000,
    timestamp: "5 minutes ago",
  },
  {
    id: 2,
    company: "Digital Dynamics",
    contact: "Mike Chen",
    source: "LinkedIn",
    type: "Phone Call",
    value: 1800,
    timestamp: "12 minutes ago",
  },
  {
    id: 3,
    company: "Innovation Labs",
    contact: "Emily Davis",
    source: "Organic",
    type: "Meeting Booked",
    value: 2500,
    timestamp: "18 minutes ago",
  },
]

export function Conversions() {
  const { toast } = useToast()

  const handleRefresh = () => {
    toast({
      title: "Refreshed",
      description: "Conversion data updated successfully",
    })
  }

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Conversion data is being exported",
    })
  }

  const handleFilter = () => {
    toast({
      title: "Filter Applied",
      description: "Showing filtered conversion results",
    })
  }

  const getConversionIcon = (type: string) => {
    switch (type) {
      case "form_submission":
        return <Mail className="h-4 w-4" />
      case "phone_call":
        return <Phone className="h-4 w-4" />
      case "meeting_booked":
        return <Calendar className="h-4 w-4" />
      default:
        return <Target className="h-4 w-4" />
    }
  }

  const getSourceColor = (source: string) => {
    switch (source) {
      case "Google Ads":
        return "bg-blue-100 text-blue-800"
      case "LinkedIn Ads":
        return "bg-indigo-100 text-indigo-800"
      case "Organic Search":
        return "bg-green-100 text-green-800"
      case "Email Marketing":
        return "bg-purple-100 text-purple-800"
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
            <h1 className="text-3xl font-bold text-gray-900">Conversions</h1>
            <p className="text-gray-600 mt-2">Track and analyze your conversion performance across all channels</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Conversions</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">85</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Conversion Value</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$170K</div>
                <p className="text-xs text-muted-foreground">+18% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.2%</div>
                <p className="text-xs text-muted-foreground">+0.8% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. ROI</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3,475%</div>
                <p className="text-xs text-muted-foreground">Across all channels</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Conversion Sources */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Conversion Sources</CardTitle>
                      <CardDescription>Performance breakdown by traffic source</CardDescription>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" onClick={handleRefresh}>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Refresh
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleFilter}>
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleExport}>
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {conversions.map((conversion) => (
                      <div
                        key={conversion.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            {getConversionIcon(conversion.type)}
                          </div>
                          <div>
                            <h4 className="font-semibold">{conversion.source}</h4>
                            <p className="text-sm text-gray-600">{conversion.campaign}</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6">
                          <div className="text-center">
                            <p className="text-sm font-medium">{conversion.conversions}</p>
                            <p className="text-xs text-gray-600">Conversions</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-medium">${conversion.value.toLocaleString()}</p>
                            <p className="text-xs text-gray-600">Value</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-medium">{conversion.rate}</p>
                            <p className="text-xs text-gray-600">Rate</p>
                          </div>
                          <div className="text-center">
                            <p className="text-sm font-medium">{conversion.roi}</p>
                            <p className="text-xs text-gray-600">ROI</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Conversions */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Recent Conversions</CardTitle>
                  <CardDescription>Latest conversion activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentConversions.map((conversion) => (
                      <div key={conversion.id} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <Target className="h-4 w-4 text-green-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{conversion.company}</p>
                          <p className="text-sm text-gray-600">{conversion.contact}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getSourceColor(conversion.source)}>{conversion.source}</Badge>
                            <span className="text-xs text-gray-500">{conversion.type}</span>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-sm font-medium text-green-600">
                              ${conversion.value.toLocaleString()}
                            </span>
                            <span className="text-xs text-gray-500">{conversion.timestamp}</span>
                          </div>
                        </div>
                      </div>
                    ))}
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
