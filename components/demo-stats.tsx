"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, DollarSign, Target, Zap, BarChart3 } from "lucide-react"

const demoStats = [
  {
    title: "Total Pipeline Value",
    value: "$2.4M",
    change: "+18%",
    icon: DollarSign,
    color: "text-green-600",
  },
  {
    title: "Active Leads",
    value: "1,247",
    change: "+23%",
    icon: Users,
    color: "text-blue-600",
  },
  {
    title: "Conversion Rate",
    value: "71.5%",
    change: "+5.2%",
    icon: Target,
    color: "text-purple-600",
  },
  {
    title: "Website Visitors",
    value: "12,450",
    change: "+31%",
    icon: TrendingUp,
    color: "text-orange-600",
  },
  {
    title: "Active Automations",
    value: "24",
    change: "+8",
    icon: Zap,
    color: "text-yellow-600",
  },
  {
    title: "Avg Deal Size",
    value: "$8,056",
    change: "+12%",
    icon: BarChart3,
    color: "text-indigo-600",
  },
]

export function DemoStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {demoStats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className={`text-xs ${stat.color}`}>
              <TrendingUp className="inline h-3 w-3 mr-1" />
              {stat.change} from last month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
