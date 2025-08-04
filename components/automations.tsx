"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { Zap, Mail, MessageSquare, Calendar, Plus, Settings, Play, BarChart3 } from "lucide-react"

const automations = [
  {
    id: 1,
    name: "Welcome Email Sequence",
    description: "Send welcome emails to new leads",
    trigger: "New lead captured",
    actions: ["Send welcome email", "Add to CRM", "Schedule follow-up"],
    status: "active",
    runs: 156,
    conversion: "24%",
  },
  {
    id: 2,
    name: "Lead Scoring Alert",
    description: "Notify sales team when lead score reaches threshold",
    trigger: "Lead score > 80",
    actions: ["Send Slack notification", "Assign to sales rep", "Create task"],
    status: "active",
    runs: 89,
    conversion: "67%",
  },
  {
    id: 3,
    name: "Abandoned Cart Recovery",
    description: "Re-engage visitors who left without converting",
    trigger: "Page exit without form submission",
    actions: ["Send follow-up email", "Show retargeting ad", "SMS reminder"],
    status: "paused",
    runs: 234,
    conversion: "18%",
  },
  {
    id: 4,
    name: "Meeting Reminder",
    description: "Automated meeting reminders and confirmations",
    trigger: "Meeting scheduled",
    actions: ["Send confirmation email", "SMS reminder 1 day before", "Calendar invite"],
    status: "active",
    runs: 67,
    conversion: "92%",
  },
]

export function Automations() {
  const { toast } = useToast()
  const [automationStates, setAutomationStates] = useState<Record<number, boolean>>(
    automations.reduce(
      (acc, automation) => {
        acc[automation.id] = automation.status === "active"
        return acc
      },
      {} as Record<number, boolean>,
    ),
  )

  const handleToggleAutomation = (id: number, enabled: boolean) => {
    setAutomationStates((prev) => ({ ...prev, [id]: enabled }))
    toast({
      title: enabled ? "Automation Enabled" : "Automation Disabled",
      description: `Automation ${enabled ? "activated" : "paused"} successfully`,
    })
  }

  const handleCreateAutomation = () => {
    toast({
      title: "Create Automation",
      description: "Automation builder would open here",
    })
  }

  const handleViewAnalytics = (name: string) => {
    toast({
      title: "Analytics",
      description: `Viewing analytics for ${name}`,
    })
  }

  const getStatusColor = (status: string) => {
    return status === "active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
  }

  const getTriggerIcon = (trigger: string) => {
    if (trigger.includes("lead")) return <Mail className="h-4 w-4" />
    if (trigger.includes("score")) return <BarChart3 className="h-4 w-4" />
    if (trigger.includes("exit")) return <MessageSquare className="h-4 w-4" />
    if (trigger.includes("meeting")) return <Calendar className="h-4 w-4" />
    return <Zap className="h-4 w-4" />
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
                <h1 className="text-3xl font-bold text-gray-900">Automations</h1>
                <p className="text-gray-600 mt-2">Automate your marketing and sales processes</p>
              </div>
              <Button onClick={handleCreateAutomation}>
                <Plus className="h-4 w-4 mr-2" />
                Create Automation
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Automations</CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">1 paused</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Runs</CardTitle>
                <Play className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">546</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Conversion</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">42%</div>
                <p className="text-xs text-muted-foreground">+8% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Time Saved</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24h</div>
                <p className="text-xs text-muted-foreground">Per week</p>
              </CardContent>
            </Card>
          </div>

          {/* Automations List */}
          <Card>
            <CardHeader>
              <CardTitle>Your Automations</CardTitle>
              <CardDescription>Manage and monitor your automated workflows</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {automations.map((automation) => (
                  <div key={automation.id} className="border rounded-lg p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            {getTriggerIcon(automation.trigger)}
                          </div>
                          <h3 className="text-lg font-semibold">{automation.name}</h3>
                          <Badge className={getStatusColor(automation.status)}>{automation.status}</Badge>
                        </div>
                        <p className="text-gray-600 mb-3">{automation.description}</p>

                        <div className="space-y-2">
                          <div>
                            <span className="text-sm font-medium text-gray-700">Trigger: </span>
                            <span className="text-sm text-gray-600">{automation.trigger}</span>
                          </div>
                          <div>
                            <span className="text-sm font-medium text-gray-700">Actions: </span>
                            <span className="text-sm text-gray-600">{automation.actions.join(", ")}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6 mt-4">
                          <div className="text-sm">
                            <span className="font-medium">{automation.runs}</span>
                            <span className="text-gray-600 ml-1">runs</span>
                          </div>
                          <div className="text-sm">
                            <span className="font-medium">{automation.conversion}</span>
                            <span className="text-gray-600 ml-1">conversion</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <Button variant="outline" size="sm" onClick={() => handleViewAnalytics(automation.name)}>
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Analytics
                        </Button>
                        <Button variant="outline" size="sm">
                          <Settings className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={automationStates[automation.id]}
                            onCheckedChange={(checked) => handleToggleAutomation(automation.id, checked)}
                          />
                        </div>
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
