"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import {
  Settings,
  Zap,
  Mail,
  Phone,
  BarChart3,
  Globe,
  MessageSquare,
  Calendar,
  CreditCard,
  Database,
  Plus,
  CheckCircle,
  AlertCircle,
} from "lucide-react"

const integrations = [
  {
    id: 1,
    name: "Google Analytics",
    description: "Track website traffic and user behavior",
    category: "Analytics",
    status: "connected",
    icon: BarChart3,
    color: "bg-orange-100 text-orange-600",
    lastSync: "2 minutes ago",
  },
  {
    id: 2,
    name: "Mailchimp",
    description: "Email marketing and automation",
    category: "Marketing",
    status: "connected",
    icon: Mail,
    color: "bg-yellow-100 text-yellow-600",
    lastSync: "1 hour ago",
  },
  {
    id: 3,
    name: "CallRail",
    description: "Call tracking and analytics",
    category: "Communication",
    status: "connected",
    icon: Phone,
    color: "bg-green-100 text-green-600",
    lastSync: "5 minutes ago",
  },
  {
    id: 4,
    name: "Slack",
    description: "Team communication and notifications",
    category: "Communication",
    status: "disconnected",
    icon: MessageSquare,
    color: "bg-purple-100 text-purple-600",
    lastSync: "Never",
  },
  {
    id: 5,
    name: "Stripe",
    description: "Payment processing and billing",
    category: "Finance",
    status: "connected",
    icon: CreditCard,
    color: "bg-blue-100 text-blue-600",
    lastSync: "30 minutes ago",
  },
  {
    id: 6,
    name: "Calendly",
    description: "Meeting scheduling and booking",
    category: "Productivity",
    status: "disconnected",
    icon: Calendar,
    color: "bg-indigo-100 text-indigo-600",
    lastSync: "Never",
  },
]

const availableIntegrations = [
  {
    name: "HubSpot",
    description: "CRM and marketing automation",
    category: "CRM",
    icon: Database,
  },
  {
    name: "Salesforce",
    description: "Enterprise CRM solution",
    category: "CRM",
    icon: Database,
  },
  {
    name: "Zapier",
    description: "Workflow automation platform",
    category: "Automation",
    icon: Zap,
  },
  {
    name: "Facebook Ads",
    description: "Social media advertising",
    category: "Marketing",
    icon: Globe,
  },
]

export function Integrations() {
  const { toast } = useToast()
  const [integrationStates, setIntegrationStates] = useState<Record<number, boolean>>(
    integrations.reduce(
      (acc, integration) => {
        acc[integration.id] = integration.status === "connected"
        return acc
      },
      {} as Record<number, boolean>,
    ),
  )

  const handleToggleIntegration = (id: number, enabled: boolean) => {
    setIntegrationStates((prev) => ({ ...prev, [id]: enabled }))
    const integration = integrations.find((i) => i.id === id)
    toast({
      title: enabled ? "Integration Connected" : "Integration Disconnected",
      description: `${integration?.name} ${enabled ? "connected" : "disconnected"} successfully`,
    })
  }

  const handleConnectIntegration = (name: string) => {
    toast({
      title: "Connect Integration",
      description: `${name} connection setup would open here`,
    })
  }

  const handleConfigureIntegration = (name: string) => {
    toast({
      title: "Configure Integration",
      description: `${name} configuration panel would open here`,
    })
  }

  const getStatusIcon = (status: string) => {
    return status === "connected" ? (
      <CheckCircle className="h-4 w-4 text-green-600" />
    ) : (
      <AlertCircle className="h-4 w-4 text-gray-400" />
    )
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Analytics":
        return "bg-orange-100 text-orange-800"
      case "Marketing":
        return "bg-purple-100 text-purple-800"
      case "Communication":
        return "bg-blue-100 text-blue-800"
      case "Finance":
        return "bg-green-100 text-green-800"
      case "Productivity":
        return "bg-indigo-100 text-indigo-800"
      case "CRM":
        return "bg-red-100 text-red-800"
      case "Automation":
        return "bg-yellow-100 text-yellow-800"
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
            <h1 className="text-3xl font-bold text-gray-900">Integrations</h1>
            <p className="text-gray-600 mt-2">Connect your favorite tools and automate your workflow</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Connected</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4</div>
                <p className="text-xs text-muted-foreground">Active integrations</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Available</CardTitle>
                <Plus className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">Ready to connect</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Data Synced</CardTitle>
                <Database className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.4M</div>
                <p className="text-xs text-muted-foreground">Records this month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Automations</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8</div>
                <p className="text-xs text-muted-foreground">Active workflows</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Connected Integrations */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Your Integrations</CardTitle>
                  <CardDescription>Manage your connected tools and services</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {integrations.map((integration) => (
                      <div
                        key={integration.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${integration.color}`}
                          >
                            <integration.icon className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold">{integration.name}</h4>
                              {getStatusIcon(integration.status)}
                            </div>
                            <p className="text-sm text-gray-600">{integration.description}</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge className={getCategoryColor(integration.category)}>{integration.category}</Badge>
                              <span className="text-xs text-gray-500">Last sync: {integration.lastSync}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleConfigureIntegration(integration.name)}
                          >
                            <Settings className="h-4 w-4 mr-2" />
                            Configure
                          </Button>
                          <Switch
                            checked={integrationStates[integration.id]}
                            onCheckedChange={(checked) => handleToggleIntegration(integration.id, checked)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Available Integrations */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Available Integrations</CardTitle>
                  <CardDescription>Connect new tools to expand functionality</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {availableIntegrations.map((integration, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            <integration.icon className="h-4 w-4 text-gray-600" />
                          </div>
                          <div>
                            <h5 className="font-medium text-sm">{integration.name}</h5>
                            <p className="text-xs text-gray-600">{integration.description}</p>
                            <Badge className={getCategoryColor(integration.category)} variant="outline">
                              {integration.category}
                            </Badge>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => handleConnectIntegration(integration.name)}>
                          <Plus className="h-3 w-3 mr-1" />
                          Connect
                        </Button>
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
