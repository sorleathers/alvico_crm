"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Settings,
  CheckCircle,
  AlertCircle,
  Clock,
  Zap,
  BarChart3,
  Mail,
  Phone,
  Database,
  MessageSquare,
  Calendar,
  DollarSign,
  Users,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Integration {
  id: string
  name: string
  description: string
  category: string
  status: "connected" | "disconnected" | "pending"
  icon: any
  features: string[]
  setupTime: string
  popularity: number
}

const initialIntegrations: Integration[] = [
  {
    id: "google-analytics",
    name: "Google Analytics",
    description: "Track website visitors and behavior analytics",
    category: "Analytics",
    status: "connected",
    icon: BarChart3,
    features: ["Visitor tracking", "Conversion tracking", "Custom events"],
    setupTime: "5 min",
    popularity: 95,
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    description: "Email marketing and automation platform",
    category: "Email Marketing",
    status: "connected",
    icon: Mail,
    features: ["Email campaigns", "List management", "Automation"],
    setupTime: "10 min",
    popularity: 88,
  },
  {
    id: "callrail",
    name: "CallRail",
    description: "Call tracking and analytics for phone leads",
    category: "Call Tracking",
    status: "disconnected",
    icon: Phone,
    features: ["Call recording", "Dynamic numbers", "Call analytics"],
    setupTime: "15 min",
    popularity: 76,
  },
  {
    id: "hubspot",
    name: "HubSpot",
    description: "Complete CRM and marketing automation suite",
    category: "CRM",
    status: "connected",
    icon: Database,
    features: ["Contact management", "Deal tracking", "Email sequences"],
    setupTime: "20 min",
    popularity: 92,
  },
  {
    id: "slack",
    name: "Slack",
    description: "Team communication and notifications",
    category: "Communication",
    status: "pending",
    icon: MessageSquare,
    features: ["Real-time alerts", "Team notifications", "Custom channels"],
    setupTime: "5 min",
    popularity: 84,
  },
  {
    id: "calendly",
    name: "Calendly",
    description: "Appointment scheduling and booking",
    category: "Scheduling",
    status: "disconnected",
    icon: Calendar,
    features: ["Online booking", "Calendar sync", "Automated reminders"],
    setupTime: "8 min",
    popularity: 79,
  },
  {
    id: "stripe",
    name: "Stripe",
    description: "Payment processing and subscription management",
    category: "Payments",
    status: "connected",
    icon: DollarSign,
    features: ["Payment processing", "Subscription billing", "Revenue tracking"],
    setupTime: "12 min",
    popularity: 91,
  },
  {
    id: "facebook-ads",
    name: "Facebook Ads",
    description: "Social media advertising and lead generation",
    category: "Advertising",
    status: "disconnected",
    icon: Users,
    features: ["Ad campaign tracking", "Lead forms", "Audience insights"],
    setupTime: "15 min",
    popularity: 82,
  },
]

export function Integrations() {
  const [integrations, setIntegrations] = useState<Integration[]>(initialIntegrations)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const { toast } = useToast()

  const categories = [
    "all",
    "Analytics",
    "Email Marketing",
    "Call Tracking",
    "CRM",
    "Communication",
    "Scheduling",
    "Payments",
    "Advertising",
  ]

  const handleToggleIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.map((integration) => {
        if (integration.id === id) {
          const newStatus = integration.status === "connected" ? "disconnected" : "connected"
          toast({
            title: `Integration ${newStatus === "connected" ? "Connected" : "Disconnected"}`,
            description: `${integration.name} has been ${newStatus === "connected" ? "connected" : "disconnected"}.`,
          })
          return { ...integration, status: newStatus }
        }
        return integration
      }),
    )
  }

  const handleSettings = (integration: Integration) => {
    toast({
      title: "Integration Settings",
      description: `Opening settings for ${integration.name}`,
    })
  }

  const handleTestConnection = (integration: Integration) => {
    toast({
      title: "Testing Connection",
      description: `Testing connection to ${integration.name}...`,
    })

    // Simulate connection test
    setTimeout(() => {
      toast({
        title: "Connection Test",
        description:
          integration.status === "connected"
            ? `✅ ${integration.name} connection successful!`
            : `❌ ${integration.name} connection failed. Please check your settings.`,
      })
    }, 2000)
  }

  const filteredIntegrations = integrations.filter((integration) => {
    const matchesSearch =
      integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      integration.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || integration.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "connected":
        return <Badge className="bg-green-100 text-green-800">Connected</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      default:
        return <Badge variant="outline">Disconnected</Badge>
    }
  }

  const connectedCount = integrations.filter((i) => i.status === "connected").length
  const pendingCount = integrations.filter((i) => i.status === "pending").length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
          <p className="text-gray-600">Connect your favorite tools and services</p>
        </div>
        <Button
          onClick={() => toast({ title: "Browse Marketplace", description: "Opening integration marketplace..." })}
        >
          <Zap className="mr-2 h-4 w-4" />
          Browse Marketplace
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Connected</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{connectedCount}</div>
            <p className="text-xs text-muted-foreground">Active integrations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingCount}</div>
            <p className="text-xs text-muted-foreground">Awaiting setup</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
            <Zap className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">50+</div>
            <p className="text-xs text-muted-foreground">Ready to connect</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search integrations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full sm:w-auto">
          <TabsList className="grid grid-cols-3 sm:grid-cols-9 w-full">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="text-xs">
                {category === "all" ? "All" : category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration) => {
          const IconComponent = integration.icon
          return (
            <Card key={integration.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <IconComponent className="h-6 w-6 text-gray-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{integration.name}</CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        {getStatusIcon(integration.status)}
                        {getStatusBadge(integration.status)}
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={integration.status === "connected"}
                    onCheckedChange={() => handleToggleIntegration(integration.id)}
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">{integration.description}</p>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Setup time: {integration.setupTime}</span>
                    <span>Popularity: {integration.popularity}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1">
                    <div className="bg-blue-500 h-1 rounded-full" style={{ width: `${integration.popularity}%` }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-gray-700">Key Features:</p>
                  <div className="flex flex-wrap gap-1">
                    {integration.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Button size="sm" variant="outline" onClick={() => handleSettings(integration)} className="flex-1">
                    <Settings className="h-3 w-3 mr-1" />
                    Settings
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleTestConnection(integration)}
                    className="flex-1"
                  >
                    Test
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredIntegrations.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No integrations found matching your criteria.</p>
          <Button
            variant="outline"
            className="mt-4 bg-transparent"
            onClick={() => {
              setSearchTerm("")
              setSelectedCategory("all")
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}
