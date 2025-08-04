"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import {
  Users,
  DollarSign,
  TrendingUp,
  Activity,
  Phone,
  Mail,
  Calendar,
  MoreHorizontal,
  Plus,
  Filter,
  Download,
} from "lucide-react"

const deals = [
  {
    id: 1,
    company: "TechCorp Solutions",
    contact: "Sarah Johnson",
    value: 45000,
    stage: "Proposal",
    probability: 75,
    closeDate: "2024-02-15",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 2,
    company: "Digital Dynamics",
    contact: "Mike Chen",
    value: 32000,
    stage: "Negotiation",
    probability: 60,
    closeDate: "2024-02-28",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 3,
    company: "Innovation Labs",
    contact: "Emily Davis",
    value: 78000,
    stage: "Qualified",
    probability: 40,
    closeDate: "2024-03-10",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 4,
    company: "Future Systems",
    contact: "David Wilson",
    value: 56000,
    stage: "Proposal",
    probability: 80,
    closeDate: "2024-02-20",
    avatar: "/placeholder.svg?height=32&width=32",
  },
]

const activities = [
  {
    id: 1,
    type: "call",
    description: "Called TechCorp Solutions - discussed pricing",
    time: "2 hours ago",
    contact: "Sarah Johnson",
  },
  {
    id: 2,
    type: "email",
    description: "Sent proposal to Digital Dynamics",
    time: "4 hours ago",
    contact: "Mike Chen",
  },
  {
    id: 3,
    type: "meeting",
    description: "Demo scheduled with Innovation Labs",
    time: "1 day ago",
    contact: "Emily Davis",
  },
  {
    id: 4,
    type: "call",
    description: "Follow-up call with Future Systems",
    time: "2 days ago",
    contact: "David Wilson",
  },
]

export function CRMDashboard() {
  const { toast } = useToast()
  const [selectedDeals, setSelectedDeals] = useState<number[]>([])

  const handleAddDeal = () => {
    toast({
      title: "Add Deal",
      description: "New deal form would open here",
    })
  }

  const handleExport = () => {
    toast({
      title: "Export Data",
      description: "Deals exported successfully",
    })
  }

  const handleFilter = () => {
    toast({
      title: "Filter Applied",
      description: "Showing filtered results",
    })
  }

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "Qualified":
        return "bg-blue-100 text-blue-800"
      case "Proposal":
        return "bg-yellow-100 text-yellow-800"
      case "Negotiation":
        return "bg-orange-100 text-orange-800"
      case "Closed Won":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "call":
        return <Phone className="h-4 w-4" />
      case "email":
        return <Mail className="h-4 w-4" />
      case "meeting":
        return <Calendar className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 lg:ml-64">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">CRM Dashboard</h1>
            <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your sales.</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Deals</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$211,000</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Leads</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-muted-foreground">+3 new this week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">68%</div>
                <p className="text-xs text-muted-foreground">+5% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Activities</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">142</div>
                <p className="text-xs text-muted-foreground">+8 today</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Deals Pipeline */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Sales Pipeline</CardTitle>
                      <CardDescription>Track your deals through the sales process</CardDescription>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" onClick={handleFilter}>
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleExport}>
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                      <Button size="sm" onClick={handleAddDeal}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Deal
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {deals.map((deal) => (
                      <div
                        key={deal.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarImage src={deal.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {deal.contact
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold">{deal.company}</h4>
                            <p className="text-sm text-gray-600">{deal.contact}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Badge className={getStageColor(deal.stage)}>{deal.stage}</Badge>
                          <div className="text-right">
                            <p className="font-semibold">${deal.value.toLocaleString()}</p>
                            <p className="text-sm text-gray-600">{deal.probability}% probability</p>
                          </div>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activities */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>Latest interactions with your leads</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                          <p className="text-sm text-gray-600">{activity.contact}</p>
                          <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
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
