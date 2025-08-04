"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Circle, Clock, AlertCircle } from "lucide-react"

const implementationTasks = [
  {
    category: "Website Setup",
    tasks: [
      { name: "Add tracking script to website", time: "5 min", difficulty: "Easy", status: "pending" },
      { name: "Update contact forms", time: "10 min", difficulty: "Easy", status: "pending" },
      { name: "Test form submissions", time: "5 min", difficulty: "Easy", status: "pending" },
      { name: "Verify visitor tracking", time: "10 min", difficulty: "Easy", status: "pending" },
    ],
  },
  {
    category: "Phone Integration",
    tasks: [
      { name: "Set up CallRail account", time: "15 min", difficulty: "Medium", status: "pending" },
      { name: "Configure dynamic number insertion", time: "20 min", difficulty: "Medium", status: "pending" },
      { name: "Test call tracking", time: "10 min", difficulty: "Easy", status: "pending" },
      { name: "Enable call recording", time: "5 min", difficulty: "Easy", status: "pending" },
    ],
  },
  {
    category: "Marketing Platforms",
    tasks: [
      { name: "Connect Google Analytics", time: "10 min", difficulty: "Medium", status: "pending" },
      { name: "Link Google Ads account", time: "15 min", difficulty: "Medium", status: "pending" },
      { name: "Connect Facebook Ads", time: "15 min", difficulty: "Medium", status: "pending" },
      { name: "Set up email marketing integration", time: "20 min", difficulty: "Medium", status: "pending" },
    ],
  },
  {
    category: "Automation Setup",
    tasks: [
      { name: "Configure lead scoring", time: "30 min", difficulty: "Hard", status: "pending" },
      { name: "Set up email sequences", time: "45 min", difficulty: "Hard", status: "pending" },
      { name: "Create automation workflows", time: "60 min", difficulty: "Hard", status: "pending" },
      { name: "Test all automations", time: "30 min", difficulty: "Medium", status: "pending" },
    ],
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "completed":
      return <CheckCircle className="h-4 w-4 text-green-600" />
    case "in-progress":
      return <Clock className="h-4 w-4 text-yellow-600" />
    case "pending":
      return <Circle className="h-4 w-4 text-gray-400" />
    default:
      return <AlertCircle className="h-4 w-4 text-red-600" />
  }
}

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Easy":
      return "bg-green-100 text-green-800"
    case "Medium":
      return "bg-yellow-100 text-yellow-800"
    case "Hard":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function ImplementationChecklist() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Implementation Checklist</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Follow this step-by-step guide to connect your CRM to your website and marketing tools. Total setup time:
          approximately 4-6 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {implementationTasks.map((category, categoryIndex) => (
          <Card key={categoryIndex}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{category.category}</span>
                <Badge variant="outline">
                  {category.tasks.filter((task) => task.status === "completed").length}/{category.tasks.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {category.tasks.map((task, taskIndex) => (
                  <div key={taskIndex} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(task.status)}
                      <div>
                        <p className="font-medium text-sm">{task.name}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {task.time}
                          </Badge>
                          <Badge variant="outline" className={`text-xs ${getDifficultyColor(task.difficulty)}`}>
                            {task.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-800">Need Help with Implementation?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-700 mb-4">
            I can handle the entire setup process for you, including all integrations and testing. This ensures
            everything works perfectly from day one.
          </p>
          <div className="flex space-x-4">
            <Button className="bg-blue-600 hover:bg-blue-700">Schedule Setup Call</Button>
            <Button variant="outline">Get Implementation Quote</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
