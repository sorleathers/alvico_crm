"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Globe, Database, Phone, Mail, BarChart3, Zap } from "lucide-react"

const dataFlow = [
  {
    source: "Your Website",
    icon: Globe,
    color: "bg-blue-100 text-blue-600",
    data: ["Page views", "Visitor IPs", "Form submissions", "Session duration"],
    arrow: true,
  },
  {
    source: "Phone System",
    icon: Phone,
    color: "bg-green-100 text-green-600",
    data: ["Call recordings", "Call duration", "Caller ID", "Source attribution"],
    arrow: true,
  },
  {
    source: "Email Marketing",
    icon: Mail,
    color: "bg-purple-100 text-purple-600",
    data: ["Open rates", "Click rates", "Responses", "Unsubscribes"],
    arrow: true,
  },
  {
    source: "Ad Platforms",
    icon: BarChart3,
    color: "bg-orange-100 text-orange-600",
    data: ["Spend data", "Impressions", "Clicks", "Conversions"],
    arrow: true,
  },
  {
    source: "CRM Database",
    icon: Database,
    color: "bg-gray-100 text-gray-600",
    data: ["Unified lead data", "Attribution", "Analytics", "Reports"],
    arrow: false,
  },
]

export function DataFlowDiagram() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Zap className="h-5 w-5" />
          <span>Real-Time Data Flow</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col lg:flex-row items-center justify-center space-y-6 lg:space-y-0 lg:space-x-4">
          {dataFlow.map((item, index) => (
            <div key={index} className="flex items-center">
              <div className="text-center">
                <div className={`w-16 h-16 rounded-full ${item.color} flex items-center justify-center mb-3`}>
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-sm mb-2">{item.source}</h3>
                <ul className="text-xs text-gray-600 space-y-1">
                  {item.data.map((dataPoint, dataIndex) => (
                    <li key={dataIndex}>• {dataPoint}</li>
                  ))}
                </ul>
              </div>
              {item.arrow && <ArrowRight className="h-6 w-6 text-gray-400 mx-4 hidden lg:block" />}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
