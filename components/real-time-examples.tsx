"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Phone, Mail, TrendingUp } from "lucide-react"

const realTimeExamples = [
  {
    type: "Website Visitor",
    icon: MapPin,
    time: "2 minutes ago",
    data: {
      company: "Microsoft Corporation",
      location: "Redmond, WA",
      pages: 5,
      source: "Google Organic",
      action: "Viewed pricing page",
    },
    status: "hot",
  },
  {
    type: "Form Submission",
    icon: Mail,
    time: "5 minutes ago",
    data: {
      name: "Sarah Johnson",
      company: "TechStart Inc",
      email: "sarah@techstart.com",
      message: "Interested in enterprise solution",
      source: "LinkedIn Ad",
    },
    status: "new",
  },
  {
    type: "Phone Call",
    icon: Phone,
    time: "12 minutes ago",
    data: {
      caller: "John Smith",
      duration: "8m 34s",
      source: "Google Ads",
      sentiment: "Positive (85%)",
      outcome: "Demo scheduled",
    },
    status: "qualified",
  },
  {
    type: "Ad Performance",
    icon: TrendingUp,
    time: "Real-time",
    data: {
      platform: "Google Ads",
      spend: "$234 today",
      clicks: 45,
      conversions: 3,
      roi: "312%",
    },
    status: "active",
  },
]

export function RealTimeExamples() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Clock className="h-5 w-5" />
          <span>Real-Time Data Examples</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {realTimeExamples.map((example, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 border rounded-lg bg-gray-50">
              <div className="flex-shrink-0">
                <div className="p-2 bg-white rounded-lg">
                  <example.icon className="h-5 w-5 text-blue-600" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium">{example.type}</h3>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant={
                        example.status === "hot" ? "destructive" : example.status === "new" ? "default" : "secondary"
                      }
                    >
                      {example.status}
                    </Badge>
                    <span className="text-xs text-gray-500">{example.time}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 text-sm">
                  {Object.entries(example.data).map(([key, value], dataIndex) => (
                    <div key={dataIndex}>
                      <span className="text-gray-600 capitalize">{key}:</span>
                      <p className="font-medium">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
