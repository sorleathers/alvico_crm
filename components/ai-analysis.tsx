"use client"
import { Sidebar } from "./sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import {
  Brain,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Target,
  Lightbulb,
  BarChart3,
  RefreshCw,
  Download,
} from "lucide-react"

const insights = [
  {
    id: 1,
    type: "opportunity",
    title: "High-Value Lead Pattern Detected",
    description: "Companies from the tech industry visiting pricing pages have 73% higher conversion rates",
    impact: "high",
    confidence: 92,
    action: "Create targeted campaign for tech companies",
    metric: "+$45K potential revenue",
  },
  {
    id: 2,
    type: "warning",
    title: "Conversion Drop on Mobile",
    description: "Mobile conversion rates decreased by 15% this week, primarily on contact forms",
    impact: "medium",
    confidence: 87,
    action: "Optimize mobile form experience",
    metric: "-12 conversions/week",
  },
  {
    id: 3,
    type: "success",
    title: "Email Campaign Performance",
    description: "Tuesday morning emails show 34% higher open rates and 28% better click-through",
    impact: "medium",
    confidence: 95,
    action: "Schedule more campaigns for Tuesday mornings",
    metric: "+18% engagement",
  },
  {
    id: 4,
    type: "opportunity",
    title: "Untapped Geographic Market",
    description: "High website traffic from Austin, TX with low conversion rates suggests market opportunity",
    impact: "high",
    confidence: 78,
    action: "Launch geo-targeted campaign for Austin market",
    metric: "+$32K potential revenue",
  },
]

const predictions = [
  {
    metric: "Monthly Revenue",
    current: 125000,
    predicted: 142000,
    confidence: 89,
    trend: "up",
  },
  {
    metric: "Lead Quality Score",
    current: 7.2,
    predicted: 8.1,
    confidence: 84,
    trend: "up",
  },
  {
    metric: "Conversion Rate",
    current: 4.2,
    predicted: 4.8,
    confidence: 91,
    trend: "up",
  },
  {
    metric: "Customer Acquisition Cost",
    current: 450,
    predicted: 380,
    confidence: 76,
    trend: "down",
  },
]

export function AIAnalysis() {
  const { toast } = useToast()

  const handleRefreshAnalysis = () => {
    toast({
      title: "Analysis Refreshed",
      description: "AI insights have been updated with latest data",
    })
  }

  const handleExportInsights = () => {
    toast({
      title: "Export Started",
      description: "AI insights report is being generated",
    })
  }

  const handleImplementAction = (action: string) => {
    toast({
      title: "Action Noted",
      description: `Implementation plan created for: ${action}`,
    })
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "opportunity":
        return <Lightbulb className="h-5 w-5 text-yellow-600" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      default:
        return <Brain className="h-5 w-5 text-blue-600" />
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case "opportunity":
        return "bg-yellow-100 text-yellow-800"
      case "warning":
        return "bg-red-100 text-red-800"
      case "success":
        return "bg-green-100 text-green-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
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
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">AI Analysis</h1>
                <p className="text-gray-600 mt-2">AI-powered insights and predictions for your business</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={handleRefreshAnalysis}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh Analysis
                </Button>
                <Button variant="outline" onClick={handleExportInsights}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">AI Insights</CardTitle>
                <Brain className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">4 high-impact opportunities</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Prediction Accuracy</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">87%</div>
                <p className="text-xs text-muted-foreground">Based on historical data</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Revenue Impact</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+$77K</div>
                <p className="text-xs text-muted-foreground">Potential monthly increase</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Data Points</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.4M</div>
                <p className="text-xs text-muted-foreground">Analyzed this month</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* AI Insights */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>AI Insights</CardTitle>
                  <CardDescription>Actionable insights discovered by AI analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {insights.map((insight) => (
                      <div key={insight.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            {getInsightIcon(insight.type)}
                            <div>
                              <h4 className="font-semibold">{insight.title}</h4>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge className={getInsightColor(insight.type)}>{insight.type}</Badge>
                                <Badge className={getImpactColor(insight.impact)}>{insight.impact} impact</Badge>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-green-600">{insight.metric}</p>
                            <p className="text-xs text-gray-600">{insight.confidence}% confidence</p>
                          </div>
                        </div>

                        <p className="text-gray-600 mb-3">{insight.description}</p>

                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-gray-700">Recommended Action:</p>
                            <p className="text-sm text-gray-600">{insight.action}</p>
                          </div>
                          <Button size="sm" onClick={() => handleImplementAction(insight.action)}>
                            Implement
                          </Button>
                        </div>

                        <div className="mt-3">
                          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                            <span>Confidence Level</span>
                            <span>{insight.confidence}%</span>
                          </div>
                          <Progress value={insight.confidence} className="h-2" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Predictions */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>AI Predictions</CardTitle>
                  <CardDescription>Next month forecasts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {predictions.map((prediction, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{prediction.metric}</span>
                          <div className="flex items-center space-x-1">
                            {prediction.trend === "up" ? (
                              <TrendingUp className="h-3 w-3 text-green-600" />
                            ) : (
                              <TrendingUp className="h-3 w-3 text-red-600 rotate-180" />
                            )}
                            <span
                              className={`text-sm font-medium ${
                                prediction.trend === "up" ? "text-green-600" : "text-red-600"
                              }`}
                            >
                              {typeof prediction.predicted === "number" && prediction.predicted > 1000
                                ? `$${prediction.predicted.toLocaleString()}`
                                : prediction.predicted}
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-600">
                          Current:{" "}
                          {typeof prediction.current === "number" && prediction.current > 1000
                            ? `$${prediction.current.toLocaleString()}`
                            : prediction.current}
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                          <span>Confidence</span>
                          <span>{prediction.confidence}%</span>
                        </div>
                        <Progress value={prediction.confidence} className="h-1" />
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
