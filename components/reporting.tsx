"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Phone,
  Mail,
  Target,
  Calendar,
  Download,
  Filter,
} from "lucide-react"

const reportingData = {
  overview: {
    totalLeads: 1247,
    qualifiedLeads: 892,
    conversionRate: 71.5,
    revenue: 145000,
    phoneConversions: 234,
    emailConversions: 156,
    formConversions: 502,
  },
  trends: {
    leads: 12,
    qualified: 8,
    conversion: 3.2,
    revenue: 18,
  },
}

const leadSources = [
  {
    source: "Google Ads",
    leads: 342,
    qualified: 256,
    rate: 74.9,
    revenue: 45600,
    trend: "up",
    change: 15,
  },
  {
    source: "Facebook Ads",
    leads: 198,
    qualified: 134,
    rate: 67.7,
    revenue: 28400,
    trend: "up",
    change: 8,
  },
  {
    source: "Organic Search",
    leads: 289,
    qualified: 218,
    rate: 75.4,
    revenue: 38900,
    trend: "up",
    change: 22,
  },
  {
    source: "LinkedIn Ads",
    leads: 156,
    qualified: 112,
    rate: 71.8,
    revenue: 22100,
    trend: "down",
    change: 5,
  },
  {
    source: "Email Marketing",
    leads: 124,
    qualified: 89,
    rate: 71.8,
    revenue: 15600,
    trend: "up",
    change: 12,
  },
]

const adPlatformPerformance = [
  {
    platform: "Google Ads",
    spend: 8900,
    clicks: 2340,
    impressions: 45600,
    ctr: 5.13,
    cpc: 3.8,
    conversions: 256,
    cpa: 34.77,
    roas: 512,
  },
  {
    platform: "Facebook Ads",
    spend: 5200,
    clicks: 1890,
    impressions: 67800,
    ctr: 2.79,
    cpc: 2.75,
    conversions: 134,
    cpa: 38.81,
    roas: 546,
  },
  {
    platform: "LinkedIn Ads",
    spend: 4100,
    clicks: 890,
    impressions: 23400,
    ctr: 3.8,
    cpc: 4.61,
    conversions: 112,
    cpa: 36.61,
    roas: 539,
  },
]

const conversionTracking = [
  {
    type: "Phone Calls",
    icon: Phone,
    total: 234,
    qualified: 189,
    rate: 80.8,
    revenue: 67800,
    avgDuration: "8m 34s",
  },
  {
    type: "Form Submissions",
    icon: Mail,
    total: 502,
    qualified: 356,
    rate: 70.9,
    revenue: 89400,
    avgDuration: null,
  },
  {
    type: "Email Responses",
    icon: Mail,
    total: 156,
    qualified: 98,
    rate: 62.8,
    revenue: 23600,
    avgDuration: null,
  },
  {
    type: "Chat Conversations",
    icon: Users,
    total: 89,
    qualified: 67,
    rate: 75.3,
    revenue: 18900,
    avgDuration: "12m 15s",
  },
]

export function Reporting() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reporting</h1>
          <p className="text-gray-600">Comprehensive analytics and performance insights</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Date Range
          </Button>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportingData.overview.totalLeads.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />+{reportingData.trends.leads}% from last
              month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qualified Leads</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportingData.overview.qualifiedLeads.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />+{reportingData.trends.qualified}% from last
              month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportingData.overview.conversionRate}%</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />+{reportingData.trends.conversion}% from last
              month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue Generated</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${reportingData.overview.revenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />+{reportingData.trends.revenue}% from last
              month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Lead Sources Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Lead Sources Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {leadSources.map((source, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-medium">{source.source}</h3>
                    <div className="flex items-center space-x-1">
                      {source.trend === "up" ? (
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      )}
                      <span className={`text-sm ${source.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                        {source.change}%
                      </span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Conversion Rate</span>
                      <span>{source.rate}%</span>
                    </div>
                    <Progress value={source.rate} className="h-2" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 ml-8">
                  <div className="text-center">
                    <p className="text-lg font-bold">{source.leads}</p>
                    <p className="text-xs text-gray-600">Total Leads</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold">{source.qualified}</p>
                    <p className="text-xs text-gray-600">Qualified</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold">${source.revenue.toLocaleString()}</p>
                    <p className="text-xs text-gray-600">Revenue</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Ad Platform Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Ad Platform Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Platform</th>
                  <th className="text-right p-2">Spend</th>
                  <th className="text-right p-2">Clicks</th>
                  <th className="text-right p-2">CTR</th>
                  <th className="text-right p-2">CPC</th>
                  <th className="text-right p-2">Conversions</th>
                  <th className="text-right p-2">CPA</th>
                  <th className="text-right p-2">ROAS</th>
                </tr>
              </thead>
              <tbody>
                {adPlatformPerformance.map((platform, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-medium">{platform.platform}</td>
                    <td className="p-2 text-right">${platform.spend.toLocaleString()}</td>
                    <td className="p-2 text-right">{platform.clicks.toLocaleString()}</td>
                    <td className="p-2 text-right">{platform.ctr}%</td>
                    <td className="p-2 text-right">${platform.cpc}</td>
                    <td className="p-2 text-right">{platform.conversions}</td>
                    <td className="p-2 text-right">${platform.cpa}</td>
                    <td className="p-2 text-right">{platform.roas}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Conversion Tracking */}
      <Card>
        <CardHeader>
          <CardTitle>Conversion Tracking</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {conversionTracking.map((conversion, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <conversion.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <h3 className="font-medium">{conversion.type}</h3>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-2xl font-bold">{conversion.total}</p>
                    <p className="text-xs text-gray-600">Total</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{conversion.qualified}</p>
                    <p className="text-xs text-gray-600">Qualified</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Conversion Rate</span>
                    <span>{conversion.rate}%</span>
                  </div>
                  <Progress value={conversion.rate} className="h-2" />

                  <div className="flex justify-between text-sm pt-2">
                    <span>Revenue Generated</span>
                    <span className="font-medium">${conversion.revenue.toLocaleString()}</span>
                  </div>

                  {conversion.avgDuration && (
                    <div className="flex justify-between text-sm">
                      <span>Avg Duration</span>
                      <span>{conversion.avgDuration}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
