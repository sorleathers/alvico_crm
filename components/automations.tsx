"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Zap, Plus, Settings, Mail, Phone, Clock, Users, TrendingUp, Copy } from "lucide-react"
import { CreateAutomationModal } from "@/components/modals/create-automation-modal"
import { FilterModal } from "@/components/modals/filter-modal"
import { ExportModal } from "@/components/modals/export-modal"
import { useToast } from "@/hooks/use-toast"

interface Automation {
  id: number
  name: string
  description: string
  trigger: string
  actions: number
  status: "active" | "paused"
  leads: number
  conversion: number
  lastTriggered: string
}

const initialAutomations: Automation[] = [
  {
    id: 1,
    name: "Welcome Email Sequence",
    description: "Send welcome emails to new leads over 5 days",
    trigger: "New lead created",
    actions: 5,
    status: "active",
    leads: 234,
    conversion: 18.5,
    lastTriggered: "2 minutes ago",
  },
  {
    id: 2,
    name: "Follow-up Call Reminder",
    description: "Create task for sales rep when lead shows high engagement",
    trigger: "Lead score > 80",
    actions: 3,
    status: "active",
    leads: 89,
    conversion: 45.2,
    lastTriggered: "15 minutes ago",
  },
  {
    id: 3,
    name: "Demo No-Show Recovery",
    description: "Re-engage leads who missed their demo appointment",
    trigger: "Demo no-show",
    actions: 4,
    status: "paused",
    leads: 45,
    conversion: 12.8,
    lastTriggered: "2 hours ago",
  },
  {
    id: 4,
    name: "Lead Nurturing Campaign",
    description: "Educational content series for cold leads",
    trigger: "Lead inactive for 7 days",
    actions: 8,
    status: "active",
    leads: 156,
    conversion: 8.9,
    lastTriggered: "5 minutes ago",
  },
  {
    id: 5,
    name: "Hot Lead Alert",
    description: "Notify sales team immediately for high-value leads",
    trigger: "Lead value > $50,000",
    actions: 2,
    status: "active",
    leads: 23,
    conversion: 78.3,
    lastTriggered: "1 hour ago",
  },
]

const workflowTemplates = [
  {
    name: "Lead Qualification",
    description: "Automatically qualify leads based on behavior and demographics",
    category: "Lead Management",
    actions: 6,
  },
  {
    name: "Abandoned Cart Recovery",
    description: "Re-engage prospects who abandoned the signup process",
    category: "E-commerce",
    actions: 4,
  },
  {
    name: "Webinar Follow-up",
    description: "Nurture webinar attendees with relevant content",
    category: "Event Marketing",
    actions: 5,
  },
  {
    name: "Customer Onboarding",
    description: "Guide new customers through the onboarding process",
    category: "Customer Success",
    actions: 7,
  },
]

export function Automations() {
  const [automations, setAutomations] = useState<Automation[]>(initialAutomations)
  const [filteredAutomations, setFilteredAutomations] = useState<Automation[]>(initialAutomations)
  const { toast } = useToast()

  const handleToggleAutomation = (id: number) => {
    setAutomations((prev) => {
      const updated = prev.map((automation) => {
        if (automation.id === id) {
          const newStatus = automation.status === "active" ? "paused" : "active"
          toast({
            title: `Automation ${newStatus === "active" ? "Activated" : "Paused"}`,
            description: `"${automation.name}" has been ${newStatus === "active" ? "activated" : "paused"}.`,
          })
          return { ...automation, status: newStatus }
        }
        return automation
      })
      setFilteredAutomations(updated)
      return updated
    })
  }

  const handleAutomationAction = (action: string, automationId: number) => {
    const automation = automations.find((a) => a.id === automationId)
    toast({
      title: `${action} Action`,
      description: `${action} performed on "${automation?.name}"`,
    })
  }

  const handleApplyFilters = (filters: any) => {
    setFilteredAutomations(automations)
    toast({
      title: "Filters Applied",
      description: "Automation data has been filtered based on your criteria.",
    })
  }

  const exportFields = [
    "Name",
    "Description",
    "Trigger",
    "Actions",
    "Status",
    "Leads Processed",
    "Conversion Rate",
    "Last Triggered",
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Automations</h1>
          <p className="text-gray-600">Create and manage automated workflows</p>
        </div>
        <div className="flex space-x-2">
          <FilterModal onApplyFilters={handleApplyFilters} />
          <ExportModal title="Automation Data" data={exportFields} />
          <CreateAutomationModal />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Automations</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{automations.filter((a) => a.status === "active").length}</div>
            <p className="text-xs text-muted-foreground">4 created this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leads Processed</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,547</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
              +23% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Conversion Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24.8%</div>
            <p className="text-xs text-muted-foreground">+3.2% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time Saved</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156h</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Automations */}
      <Card>
        <CardHeader>
          <CardTitle>Active Automations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredAutomations.map((automation) => (
              <div
                key={automation.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div
                      className={`p-2 rounded-lg ${automation.status === "active" ? "bg-green-100" : "bg-gray-100"}`}
                    >
                      <Zap
                        className={`h-5 w-5 ${automation.status === "active" ? "text-green-600" : "text-gray-600"}`}
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-medium">{automation.name}</h3>
                      <Badge variant={automation.status === "active" ? "default" : "secondary"}>
                        {automation.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{automation.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>Trigger: {automation.trigger}</span>
                      <span>•</span>
                      <span>{automation.actions} actions</span>
                      <span>•</span>
                      <span>Last triggered: {automation.lastTriggered}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-lg font-bold">{automation.leads}</p>
                    <p className="text-xs text-gray-600">Leads</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold">{automation.conversion}%</p>
                    <p className="text-xs text-gray-600">Conversion</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={automation.status === "active"}
                      onCheckedChange={() => handleToggleAutomation(automation.id)}
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleAutomationAction("Settings", automation.id)}
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleAutomationAction("Duplicate", automation.id)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Workflow Builder Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Workflow Builder</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="flex items-center justify-center space-x-8">
              {/* Trigger */}
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                  <Zap className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-sm font-medium">Trigger</p>
                <p className="text-xs text-gray-600">New lead created</p>
              </div>

              <div className="w-8 h-0.5 bg-gray-300"></div>

              {/* Action 1 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-2">
                  <Mail className="h-8 w-8 text-green-600" />
                </div>
                <p className="text-sm font-medium">Send Email</p>
                <p className="text-xs text-gray-600">Welcome message</p>
              </div>

              <div className="w-8 h-0.5 bg-gray-300"></div>

              {/* Action 2 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-2">
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
                <p className="text-sm font-medium">Wait</p>
                <p className="text-xs text-gray-600">2 days</p>
              </div>

              <div className="w-8 h-0.5 bg-gray-300"></div>

              {/* Action 3 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                  <Phone className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-sm font-medium">Create Task</p>
                <p className="text-xs text-gray-600">Follow-up call</p>
              </div>
            </div>
            <div className="text-center mt-6">
              <Button onClick={() => toast({ title: "Workflow Builder", description: "Opening workflow builder..." })}>
                <Plus className="mr-2 h-4 w-4" />
                Build New Workflow
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Automation Templates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {workflowTemplates.map((template, index) => (
              <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium">{template.name}</h3>
                  <Badge variant="outline">{template.category}</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500">{template.actions} actions</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      toast({ title: "Template Applied", description: `"${template.name}" template applied` })
                    }
                  >
                    Use Template
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
