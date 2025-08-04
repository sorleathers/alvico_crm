"use client"
import { Sidebar } from "./sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import {
  Users,
  Eye,
  Clock,
  MapPin,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
  Filter,
  Download,
  RefreshCw,
} from "lucide-react"

const visitors = [
  {
    id: 1,
    company: "TechStart Inc.",
    location: "San Francisco, CA",
    pages: 8,
    duration: "4m 32s",
    device: "Desktop",
    source: "Google Organic",
    timestamp: "2 minutes ago",
    status: "active",
  },
  {
    id: 2,
    company: "Digital Solutions LLC",
    location: "New York, NY",
    pages: 12,
    duration: "7m 18s",
    device: "Mobile",
    source: "LinkedIn",
    timestamp: "8 minutes ago",
    status: "left",
  },
  {
    id: 3,
    company: "Innovation Corp",
    location: "Austin, TX",
    pages: 5,
    duration: "2m 45s",
    device: "Tablet",
    source: "Direct",
    timestamp: "15 minutes ago",
    status: "left",
  },
  {
    id: 4,
    company: "Future Dynamics",
    location: "Seattle, WA",
    pages: 15,
    duration: "12m 03s",
    device: "Desktop",
    source: "Google Ads",
    timestamp: "23 minutes ago",
    status: "left",
  },
]

export function WebsiteVisitors() {
  const { toast } = useToast()

  const handleRefresh = () => {
    toast({
      title: "Refreshed",
      description: "Visitor data updated successfully",
    })
  }

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Visitor data is being exported",
    })
  }

  const handleFilter = () => {
    toast({
      title: "Filter Applied",
      description: "Showing filtered visitor results",
    })
  }

  const getDeviceIcon = (device: string) => {
    switch (device) {
      case "Desktop":
        return <Monitor className="h-4 w-4" />
      case "Mobile":
        return <Smartphone className="h-4 w-4" />
      case "Tablet":
        return <Tablet className="h-4 w-4" />
      default:
        return <Globe className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    return status === "active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 lg:ml-64">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Website Visitors</h1>
            <p className="text-gray-600 mt-2">Track and identify companies visiting your website</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Visitors</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">Currently browsing</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Today's Visits</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">247</div>
                <p className="text-xs text-muted-foreground">+18% from yesterday</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Duration</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5m 42s</div>
                <p className="text-xs text-muted-foreground">+1m 12s from avg</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Identified</CardTitle>
                <MapPin className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">68%</div>
                <p className="text-xs text-muted-foreground">Company identification rate</p>
              </CardContent>
            </Card>
          </div>

          {/* Visitors Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Visitors</CardTitle>
                  <CardDescription>Companies that have visited your website recently</CardDescription>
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
                {visitors.map((visitor) => (
                  <div
                    key={visitor.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Globe className="h-5 w-5 text-blue-600" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold">{visitor.company}</h4>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin className="h-3 w-3" />
                          <span>{visitor.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-sm font-medium">{visitor.pages}</p>
                        <p className="text-xs text-gray-600">Pages</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium">{visitor.duration}</p>
                        <p className="text-xs text-gray-600">Duration</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        {getDeviceIcon(visitor.device)}
                        <span className="text-sm">{visitor.device}</span>
                      </div>
                      <Badge className={getStatusColor(visitor.status)}>{visitor.status}</Badge>
                      <div className="text-right">
                        <p className="text-sm font-medium">{visitor.source}</p>
                        <p className="text-xs text-gray-600">{visitor.timestamp}</p>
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
  )
}
