"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, DollarSign, TrendingUp, Phone, Mail, Calendar, MoreHorizontal } from "lucide-react"
import { AddDealModal } from "@/components/modals/add-deal-modal"
import { FilterModal } from "@/components/modals/filter-modal"
import { ExportModal } from "@/components/modals/export-modal"
import { useToast } from "@/hooks/use-toast"

const deals = [
  {
    id: 1,
    company: "Acme Corporation",
    contact: "John Smith",
    value: 25000,
    stage: "Proposal",
    probability: 75,
    closeDate: "2024-02-15",
    lastActivity: "2 hours ago",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 2,
    company: "TechStart Inc",
    contact: "Sarah Johnson",
    value: 45000,
    stage: "Negotiation",
    probability: 60,
    closeDate: "2024-02-20",
    lastActivity: "1 day ago",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 3,
    company: "Global Solutions",
    contact: "Mike Davis",
    value: 15000,
    stage: "Qualified",
    probability: 40,
    closeDate: "2024-03-01",
    lastActivity: "3 days ago",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: 4,
    company: "Innovation Labs",
    contact: "Lisa Chen",
    value: 60000,
    stage: "Proposal",
    probability: 80,
    closeDate: "2024-02-10",
    lastActivity: "5 hours ago",
    avatar: "/placeholder.svg?height=32&width=32",
  },
]

const activities = [
  {
    id: 1,
    type: "call",
    description: "Called John Smith at Acme Corporation",
    time: "2 hours ago",
    status: "completed",
  },
  {
    id: 2,
    type: "email",
    description: "Sent proposal to TechStart Inc",
    time: "4 hours ago",
    status: "completed",
  },
  {
    id: 3,
    type: "meeting",
    description: "Demo scheduled with Global Solutions",
    time: "Tomorrow 2:00 PM",
    status: "scheduled",
  },
  {
    id: 4,
    type: "follow-up",
    description: "Follow up with Innovation Labs",
    time: "Friday 10:00 AM",
    status: "scheduled",
  },
]

export function CRMDashboard() {
  const [filteredDeals, setFilteredDeals] = useState(deals)
  const { toast } = useToast()

  const handleDealAction = (action: string, dealId: number) => {
    const deal = deals.find((d) => d.id === dealId)
    toast({
      title: `${action} Action`,
      description: `${action} performed on ${deal?.company}`,
    })
  }

  const handleApplyFilters = (filters: any) => {
    setFilteredDeals(deals)
    toast({
      title: "Filters Applied",
      description: "Deal data has been filtered based on your criteria.",
    })
  }

  const exportFields = ["Company", "Contact", "Value", "Stage", "Probability", "Close Date", "Last Activity"]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ALVI CO CRM Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your sales.</p>
        </div>
        <div className="flex space-x-2">
          <FilterModal onApplyFilters={handleApplyFilters} />
          <ExportModal title="Deal Data" data={exportFields} />
          <AddDealModal />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast({ title: "Total Leads", description: "1,247 total leads this month" })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +18% from last month
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast({ title: "Revenue", description: "$145,000 revenue this month" })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$145,000</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +22% from last month
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast({ title: "Conversion Rate", description: "3.2% conversion rate this month" })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2%</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +0.4% from last month
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast({ title: "Active Deals", description: "89 deals currently in pipeline" })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Deals</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">12 closing this week</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Deals Pipeline */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Sales Pipeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredDeals.map((deal) => (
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
                        <h3 className="font-medium">{deal.company}</h3>
                        <p className="text-sm text-gray-600">{deal.contact}</p>
                        <p className="text-xs text-gray-500">Last activity: {deal.lastActivity}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-medium">${deal.value.toLocaleString()}</p>
                        <Badge variant="outline">{deal.stage}</Badge>
                      </div>

                      <div className="text-center">
                        <p className="text-sm font-medium">{deal.probability}%</p>
                        <p className="text-xs text-gray-600">Close: {deal.closeDate}</p>
                      </div>

                      <div className="flex space-x-1">
                        <Button size="sm" variant="outline" onClick={() => handleDealAction("Call", deal.id)}>
                          <Phone className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleDealAction("Email", deal.id)}>
                          <Mail className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleDealAction("Schedule", deal.id)}>
                          <Calendar className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleDealAction("More", deal.id)}>
                          <MoreHorizontal className="h-3 w-3" />
                        </Button>
                      </div>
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
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                    onClick={() =>
                      toast({
                        title: "Activity Details",
                        description: activity.description,
                      })
                    }
                  >
                    <div className="flex-shrink-0">
                      {activity.type === "call" && <Phone className="h-4 w-4 text-blue-600" />}
                      {activity.type === "email" && <Mail className="h-4 w-4 text-green-600" />}
                      {activity.type === "meeting" && <Calendar className="h-4 w-4 text-purple-600" />}
                      {activity.type === "follow-up" && <TrendingUp className="h-4 w-4 text-orange-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.description}</p>
                      <p className="text-xs text-gray-600">{activity.time}</p>
                      <Badge variant={activity.status === "completed" ? "default" : "secondary"} className="mt-1">
                        {activity.status}
                      </Badge>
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
