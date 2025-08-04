"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Phone,
  Mail,
  Globe,
  Calendar,
  RefreshCw,
  Eye,
  MousePointer,
  ShoppingCart,
} from "lucide-react"
import { FilterModal } from "@/components/modals/filter-modal"
import { ExportModal } from "@/components/modals/export-modal"
import { useToast } from "@/hooks/use-toast"

interface ConversionSource {
  id: string
  name: string
  type: string
  conversions: number
  revenue: number
  conversionRate: number
  trend: "up" | "down" | "stable"
  trendValue: number
  isActive: boolean
  icon: any
}

interface RecentConversion {
  id: string
  source: string
  type: string
  value: number
  timestamp: string
  leadName: string
  status: "completed" | "pending" | "failed"
}

const initialConversionSources: ConversionSource[] = [
  {
    id: "google-ads",
    name: "Google Ads",
    type: "Paid Search",
    conversions: 145,
    revenue: 87500,
    conversionRate: 3.2,
    trend: "up",
    trendValue: 12.5,
    isActive: true,
    icon: Globe,
  },
  {
    id: "facebook-ads",
    name: "Facebook Ads",
    type: "Social Media",
    conversions: 89,
    revenue: 45200,
    conversionRate: 2.8,
    trend: "down",
    trendValue: -5.2,
    isActive: true,
    icon: Users,
  },
  {
    id: "email-campaigns",
    name: "Email Campaigns",
    type: "Email Marketing",
    conversions: 234,
    revenue: 125600,
    conversionRate: 8.5,
    trend: "up",
    trendValue: 18.3,
    isActive: true,
    icon: Mail,
  },
  {
    id: "phone-calls",
    name: "Phone Calls",
    type: "Direct Contact",
    conversions: 67,
    revenue: 156800,
    conversionRate: 45.2,
    trend: "up",
    trendValue: 8.7,
    isActive: true,
    icon: Phone,
  },
  {
    id: "website-forms",
    name: "Website Forms",
    type: "Organic",
    conversions: 178,
    revenue: 89400,
    conversionRate: 5.6,
    trend: "stable",
    trendValue: 0.8,
    isActive: false,
    icon: MousePointer,
  },
  {
    id: "webinars",
    name: "Webinars",
    type: "Events",
    conversions: 45,
    revenue: 67500,
    conversionRate: 12.8,
    trend: "up",
    trendValue: 25.4,
    isActive: true,
    icon: Calendar,
  },
]

const recentConversions: RecentConversion[] = [
  {
    id: "1",
    source: "Google Ads",
    type: "Demo Request",
    value: 2500,
    timestamp: "2 minutes ago",
    leadName: "John Smith",
    status: "completed",
  },
  {
    id: "2",
    source: "Email Campaign",
    type: "Purchase",
    value: 5600,
    timestamp: "15 minutes ago",
    leadName: "Sarah Johnson",
    status: "completed",
  },
  {
    id: "3",
    source: "Phone Call",
    type: "Consultation",
    value: 12000,
    timestamp: "1 hour ago",
    leadName: "Mike Davis",
    status: "pending",
  },
  {
    id: "4",
    source: "Facebook Ads",
    type: "Sign Up",
    value: 850,
    timestamp: "2 hours ago",
    leadName: "Lisa Wilson",
    status: "completed",
  },
  {
    id: "5",
    source: "Webinar",
    type: "Premium Plan",
    value: 8900,
    timestamp: "3 hours ago",
    leadName: "David Brown",
    status: "failed",
  },
]

export function Conversions() {
  const [conversionSources, setConversionSources] = useState<ConversionSource[]>(initialConversionSources)
  const [activeTab, setActiveTab] = useState("overview")
  const { toast } = useToast()

  const handleToggleSource = (id: string) => {
    setConversionSources((prev) =>
      prev.map((source) => {
        if (source.id === id) {
          const newStatus = !source.isActive
          toast({
            title: `Source ${newStatus ? "Activated" : "Deactivated"}`,
            description: `${source.name} tracking has been ${newStatus ? "enabled" : "disabled"}.`,
          })
          return { ...source, isActive: newStatus }
        }
        return source
      }),
    )
  }

  const handleRefreshData = () => {
    toast({
      title: "Refreshing Data",
      description: "Updating conversion data from all sources...",
    })
  }

  const handleViewDetails = (source: ConversionSource) => {
    toast({
      title: "Source Details",
      description: `Viewing detailed analytics for ${source.name}`,
    })
  }

  const handleConversionAction = (conversionId: string, action: string) => {
    const conversion = recentConversions.find((c) => c.id === conversionId)
    toast({
      title: `${action} Conversion`,
      description: `${action} performed on conversion from ${conversion?.leadName}`,
    })
  }

  const totalConversions = conversionSources.reduce((sum, source) => sum + source.conversions, 0)
  const totalRevenue = conversionSources.reduce((sum, source) => sum + source.revenue, 0)
  const avgConversionRate =
    conversionSources.reduce((sum, source) => sum + source.conversionRate, 0) / conversionSources.length
  const activeSourcesCount = conversionSources.filter((source) => source.isActive).length

  const exportFields = ["Source Name", "Type", "Conversions", "Revenue", "Conversion Rate", "Trend", "Status"]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Conversions</h1>
          <p className="text-gray-600">Track and analyze your conversion performance</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleRefreshData}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <FilterModal
            onApplyFilters={() => toast({ title: "Filters Applied", description: "Conversion data filtered" })}
          />
          <ExportModal title="Conversion Data" data={exportFields} />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() =>
            toast({ title: "Total Conversions", description: `${totalConversions} conversions this month` })
          }
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Conversions</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalConversions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
              +15.2% from last month
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() =>
            toast({ title: "Total Revenue", description: `$${totalRevenue.toLocaleString()} generated this month` })
          }
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
              +22.8% from last month
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() =>
            toast({
              title: "Avg Conversion Rate",
              description: `${avgConversionRate.toFixed(1)}% average across all sources`,
            })
          }
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgConversionRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
              +3.4% from last month
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() =>
            toast({ title: "Active Sources", description: `${activeSourcesCount} sources currently tracking` })
          }
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sources</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeSourcesCount}</div>
            <p className="text-xs text-muted-foreground">of {conversionSources.length} total sources</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="sources">Sources</TabsTrigger>
          <TabsTrigger value="recent">Recent</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Conversion Sources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {conversionSources.map((source) => {
              const IconComponent = source.icon
              return (
                <Card key={source.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${source.isActive ? "bg-green-100" : "bg-gray-100"}`}>
                          <IconComponent
                            className={`h-5 w-5 ${source.isActive ? "text-green-600" : "text-gray-400"}`}
                          />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{source.name}</CardTitle>
                          <p className="text-sm text-gray-600">{source.type}</p>
                        </div>
                      </div>
                      <Switch checked={source.isActive} onCheckedChange={() => handleToggleSource(source.id)} />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Conversions</p>
                        <p className="text-2xl font-bold">{source.conversions}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Revenue</p>
                        <p className="text-2xl font-bold">${source.revenue.toLocaleString()}</p>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">Conversion Rate</span>
                        <span className="text-sm font-medium">{source.conversionRate}%</span>
                      </div>
                      <Progress value={source.conversionRate} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        {source.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : source.trend === "down" ? (
                          <TrendingDown className="h-4 w-4 text-red-500" />
                        ) : (
                          <TrendingUp className="h-4 w-4 text-gray-400" />
                        )}
                        <span
                          className={`text-sm ${
                            source.trend === "up"
                              ? "text-green-600"
                              : source.trend === "down"
                                ? "text-red-600"
                                : "text-gray-600"
                          }`}
                        >
                          {source.trend === "up" ? "+" : source.trend === "down" ? "" : "±"}
                          {source.trendValue}%
                        </span>
                      </div>
                      <Button size="sm" variant="outline" onClick={() => handleViewDetails(source)}>
                        <Eye className="h-3 w-3 mr-1" />
                        Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="sources" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Conversion Sources Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {conversionSources.map((source) => {
                  const IconComponent = source.icon
                  return (
                    <div
                      key={source.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${source.isActive ? "bg-green-100" : "bg-gray-100"}`}>
                          <IconComponent
                            className={`h-5 w-5 ${source.isActive ? "text-green-600" : "text-gray-400"}`}
                          />
                        </div>
                        <div>
                          <h3 className="font-medium">{source.name}</h3>
                          <p className="text-sm text-gray-600">{source.type}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <p className="text-lg font-bold">{source.conversions}</p>
                          <p className="text-xs text-gray-600">Conversions</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold">${source.revenue.toLocaleString()}</p>
                          <p className="text-xs text-gray-600">Revenue</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold">{source.conversionRate}%</p>
                          <p className="text-xs text-gray-600">Rate</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch checked={source.isActive} onCheckedChange={() => handleToggleSource(source.id)} />
                          <Button size="sm" variant="outline" onClick={() => handleViewDetails(source)}>
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recent" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Conversions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentConversions.map((conversion) => (
                  <div
                    key={conversion.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <Badge
                          variant={
                            conversion.status === "completed"
                              ? "default"
                              : conversion.status === "pending"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {conversion.status}
                        </Badge>
                      </div>
                      <div>
                        <h3 className="font-medium">{conversion.leadName}</h3>
                        <p className="text-sm text-gray-600">
                          {conversion.source} • {conversion.type}
                        </p>
                        <p className="text-xs text-gray-500">{conversion.timestamp}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-lg font-bold">${conversion.value.toLocaleString()}</p>
                        <p className="text-xs text-gray-600">Value</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleConversionAction(conversion.id, "View")}
                        >
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleConversionAction(conversion.id, "Contact")}
                        >
                          <Mail className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
