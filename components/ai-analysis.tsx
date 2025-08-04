"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Brain,
  TrendingUp,
  TrendingDown,
  Phone,
  Mail,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Calendar,
  Download,
} from "lucide-react"
import { FilterModal } from "@/components/modals/filter-modal"
import { ExportModal } from "@/components/modals/export-modal"
import { useToast } from "@/hooks/use-toast"

const weeklyInsights = {
  summary:
    "This week showed strong performance with a 23% increase in qualified leads. Call sentiment improved significantly, with 78% positive interactions. Key opportunity: Follow up on 12 high-intent prospects within 24 hours.",
  metrics: {
    totalLeads: 156,
    qualifiedLeads: 89,
    conversionRate: 57.1,
    avgSentiment: 0.78,
  },
  trends: [
    { metric: "Lead Quality", change: 15, direction: "up" },
    { metric: "Response Time", change: 8, direction: "down" },
    { metric: "Call Duration", change: 12, direction: "up" },
    { metric: "Email Open Rate", change: 5, direction: "up" },
  ],
}

const interactions = [
  {
    id: 1,
    type: "call",
    contact: "John Smith - Acme Corp",
    timestamp: "2 hours ago",
    sentiment: 0.85,
    summary: "Very interested in enterprise solution. Mentioned budget approval needed. Follow up in 3 days.",
    duration: "12m 34s",
    outcome: "qualified",
  },
  {
    id: 2,
    type: "form",
    contact: "Sarah Johnson - TechStart",
    timestamp: "4 hours ago",
    sentiment: 0.65,
    summary: "Requested demo for team of 50. Concerns about integration with existing tools.",
    duration: null,
    outcome: "demo_scheduled",
  },
  {
    id: 3,
    type: "call",
    contact: "Mike Davis - Global Solutions",
    timestamp: "6 hours ago",
    sentiment: 0.25,
    summary: "Not ready to make decision. Budget constraints mentioned. Suggested follow up in Q2.",
    duration: "8m 15s",
    outcome: "nurture",
  },
  {
    id: 4,
    type: "email",
    contact: "Lisa Chen - Innovation Labs",
    timestamp: "1 day ago",
    sentiment: 0.92,
    summary: "Extremely positive response to proposal. Ready to move forward with implementation.",
    duration: null,
    outcome: "qualified",
  },
]

function getSentimentColor(sentiment: number) {
  if (sentiment >= 0.7) return "text-green-600 bg-green-50"
  if (sentiment >= 0.4) return "text-yellow-600 bg-yellow-50"
  return "text-red-600 bg-red-50"
}

function getSentimentIcon(sentiment: number) {
  if (sentiment >= 0.7) return ThumbsUp
  return ThumbsDown
}

export function AIAnalysis() {
  const [filteredInteractions, setFilteredInteractions] = useState(interactions)
  const { toast } = useToast()

  const handleApplyFilters = (filters: any) => {
    setFilteredInteractions(interactions)
    toast({
      title: "Filters Applied",
      description: "AI analysis data has been filtered based on your criteria.",
    })
  }

  const handleInteractionClick = (interaction: any) => {
    toast({
      title: interaction.contact,
      description: `${interaction.type} interaction with ${Math.round(interaction.sentiment * 100)}% sentiment`,
    })
  }

  const exportFields = [
    "Contact",
    "Type",
    "Sentiment Score",
    "Summary",
    "Duration",
    "Outcome",
    "Timestamp",
    "Follow-up Required",
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Analysis</h1>
          <p className="text-gray-600">AI-powered insights and sentiment analysis</p>
        </div>
        <div className="flex space-x-2">
          <FilterModal onApplyFilters={handleApplyFilters} />
          <ExportModal title="AI Analysis Data" data={exportFields} />
          <Button
            onClick={() =>
              toast({ title: "Report Generated", description: "AI analysis report has been generated and downloaded." })
            }
          >
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Weekly Summary */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-blue-600" />
            <CardTitle>Weekly Performance Summary</CardTitle>
            <Badge
              variant="outline"
              className="cursor-pointer"
              onClick={() => toast({ title: "Date Range", description: "Analysis for Jan 29 - Feb 4, 2024" })}
            >
              <Calendar className="h-3 w-3 mr-1" />
              Jan 29 - Feb 4, 2024
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div
            className="bg-blue-50 p-4 rounded-lg mb-6 cursor-pointer hover:bg-blue-100 transition-colors"
            onClick={() => toast({ title: "AI Insights", description: weeklyInsights.summary })}
          >
            <p className="text-gray-800">{weeklyInsights.summary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div
              className="text-center cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors"
              onClick={() =>
                toast({
                  title: "Total Leads",
                  description: `${weeklyInsights.metrics.totalLeads} total leads this week`,
                })
              }
            >
              <div className="text-2xl font-bold text-blue-600">{weeklyInsights.metrics.totalLeads}</div>
              <p className="text-sm text-gray-600">Total Leads</p>
            </div>
            <div
              className="text-center cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors"
              onClick={() =>
                toast({
                  title: "Qualified Leads",
                  description: `${weeklyInsights.metrics.qualifiedLeads} qualified leads this week`,
                })
              }
            >
              <div className="text-2xl font-bold text-green-600">{weeklyInsights.metrics.qualifiedLeads}</div>
              <p className="text-sm text-gray-600">Qualified Leads</p>
            </div>
            <div
              className="text-center cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors"
              onClick={() =>
                toast({
                  title: "Conversion Rate",
                  description: `${weeklyInsights.metrics.conversionRate}% conversion rate this week`,
                })
              }
            >
              <div className="text-2xl font-bold text-purple-600">{weeklyInsights.metrics.conversionRate}%</div>
              <p className="text-sm text-gray-600">Conversion Rate</p>
            </div>
            <div
              className="text-center cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors"
              onClick={() =>
                toast({
                  title: "Average Sentiment",
                  description: `${Math.round(weeklyInsights.metrics.avgSentiment * 100)}% average sentiment score`,
                })
              }
            >
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(weeklyInsights.metrics.avgSentiment * 100)}%
              </div>
              <p className="text-sm text-gray-600">Avg Sentiment</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trends */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weeklyInsights.trends.map((trend, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() =>
                  toast({
                    title: trend.metric,
                    description: `${trend.metric} ${trend.direction === "up" ? "increased" : "decreased"} by ${trend.change}%`,
                  })
                }
              >
                <span className="font-medium">{trend.metric}</span>
                <div className="flex items-center space-x-2">
                  {trend.direction === "up" ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  )}
                  <span className={`font-medium ${trend.direction === "up" ? "text-green-600" : "text-red-600"}`}>
                    {trend.change}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Lead Quality Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Lead Quality Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div
                className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                onClick={() => toast({ title: "Good Leads", description: "89 good quality leads (57% of total)" })}
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Good Leads</span>
                  <span className="text-sm text-gray-600">89 (57%)</span>
                </div>
                <Progress value={57} className="h-2" />
              </div>
              <div
                className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                onClick={() =>
                  toast({ title: "Average Leads", description: "45 average quality leads (29% of total)" })
                }
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Average Leads</span>
                  <span className="text-sm text-gray-600">45 (29%)</span>
                </div>
                <Progress value={29} className="h-2" />
              </div>
              <div
                className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                onClick={() => toast({ title: "Poor Leads", description: "22 poor quality leads (14% of total)" })}
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Poor Leads</span>
                  <span className="text-sm text-gray-600">22 (14%)</span>
                </div>
                <Progress value={14} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sentiment Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div
                className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                onClick={() =>
                  toast({ title: "Positive Sentiment", description: "78% of interactions had positive sentiment" })
                }
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Positive</span>
                  <span className="text-sm text-gray-600">78%</span>
                </div>
                <Progress value={78} className="h-2" />
              </div>
              <div
                className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                onClick={() =>
                  toast({ title: "Neutral Sentiment", description: "15% of interactions had neutral sentiment" })
                }
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Neutral</span>
                  <span className="text-sm text-gray-600">15%</span>
                </div>
                <Progress value={15} className="h-2" />
              </div>
              <div
                className="cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                onClick={() =>
                  toast({ title: "Negative Sentiment", description: "7% of interactions had negative sentiment" })
                }
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Negative</span>
                  <span className="text-sm text-gray-600">7%</span>
                </div>
                <Progress value={7} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Interactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Interactions with AI Sentiment Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredInteractions.map((interaction) => {
              const SentimentIcon = getSentimentIcon(interaction.sentiment)
              return (
                <div
                  key={interaction.id}
                  className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => handleInteractionClick(interaction)}
                >
                  <div className="flex-shrink-0">
                    {interaction.type === "call" && <Phone className="h-5 w-5 text-blue-600" />}
                    {interaction.type === "form" && <MessageSquare className="h-5 w-5 text-green-600" />}
                    {interaction.type === "email" && <Mail className="h-5 w-5 text-purple-600" />}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">{interaction.contact}</h3>
                      <div className="flex items-center space-x-2">
                        <div
                          className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs cursor-pointer hover:opacity-80 ${getSentimentColor(interaction.sentiment)}`}
                          onClick={(e) => {
                            e.stopPropagation()
                            toast({
                              title: "Sentiment Analysis",
                              description: `${Math.round(interaction.sentiment * 100)}% sentiment score based on AI analysis`,
                            })
                          }}
                        >
                          <SentimentIcon className="h-3 w-3" />
                          <span>{Math.round(interaction.sentiment * 100)}%</span>
                        </div>
                        <Badge
                          variant="outline"
                          className="cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation()
                            toast({
                              title: "Outcome",
                              description: `Interaction outcome: ${interaction.outcome.replace("_", " ")}`,
                            })
                          }}
                        >
                          {interaction.outcome.replace("_", " ")}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-2">{interaction.summary}</p>

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span
                        className="cursor-pointer hover:text-blue-600"
                        onClick={(e) => {
                          e.stopPropagation()
                          toast({ title: "Timestamp", description: `Interaction occurred ${interaction.timestamp}` })
                        }}
                      >
                        {interaction.timestamp}
                      </span>
                      {interaction.duration && (
                        <span
                          className="cursor-pointer hover:text-blue-600"
                          onClick={(e) => {
                            e.stopPropagation()
                            toast({ title: "Duration", description: `Interaction lasted ${interaction.duration}` })
                          }}
                        >
                          Duration: {interaction.duration}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
