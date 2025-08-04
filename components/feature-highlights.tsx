"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BarChart3,
  Users,
  Zap,
  TrendingUp,
  Brain,
  Search,
  FileText,
  Settings,
  CheckCircle,
  Star,
  Rocket,
} from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "Complete CRM Dashboard",
    description: "Manage leads, deals, and customer relationships in one place",
    benefits: ["Pipeline Management", "Deal Tracking", "Customer Profiles", "Sales Analytics"],
    status: "Core Feature",
  },
  {
    icon: Users,
    title: "Website Visitor Tracking",
    description: "See who visits your website and convert them into leads",
    benefits: ["Real-time Tracking", "Company Identification", "Lead Scoring", "Behavior Analysis"],
    status: "Premium",
  },
  {
    icon: Zap,
    title: "Marketing Automation",
    description: "Automate your marketing workflows and nurture leads",
    benefits: ["Email Sequences", "Lead Nurturing", "Trigger-based Actions", "A/B Testing"],
    status: "Advanced",
  },
  {
    icon: TrendingUp,
    title: "Conversion Analytics",
    description: "Track and optimize your conversion funnel",
    benefits: ["Multi-channel Attribution", "ROI Tracking", "Conversion Paths", "Performance Metrics"],
    status: "Analytics",
  },
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description: "Get intelligent recommendations and predictions",
    benefits: ["Lead Scoring", "Sentiment Analysis", "Predictive Analytics", "Smart Recommendations"],
    status: "AI Feature",
  },
  {
    icon: Search,
    title: "SEO Keyword Tracking",
    description: "Monitor your search engine rankings and SEO performance",
    benefits: ["Rank Tracking", "Competitor Analysis", "Keyword Research", "SERP Monitoring"],
    status: "SEO Tools",
  },
  {
    icon: FileText,
    title: "Advanced Reporting",
    description: "Generate detailed reports and business intelligence",
    benefits: ["Custom Reports", "Data Visualization", "Export Options", "Scheduled Reports"],
    status: "Business Intelligence",
  },
  {
    icon: Settings,
    title: "Third-party Integrations",
    description: "Connect with your favorite tools and platforms",
    benefits: ["CRM Integration", "Email Marketing", "Analytics Tools", "Social Media"],
    status: "Integrations",
  },
]

const statusColors = {
  "Core Feature": "bg-blue-100 text-blue-800",
  Premium: "bg-purple-100 text-purple-800",
  Advanced: "bg-green-100 text-green-800",
  Analytics: "bg-orange-100 text-orange-800",
  "AI Feature": "bg-pink-100 text-pink-800",
  "SEO Tools": "bg-yellow-100 text-yellow-800",
  "Business Intelligence": "bg-indigo-100 text-indigo-800",
  Integrations: "bg-gray-100 text-gray-800",
}

export function FeatureHighlights() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Rocket className="h-8 w-8 text-blue-600" />
          <h2 className="text-3xl font-bold text-gray-900">ALVI CO CRM Features</h2>
        </div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          A comprehensive business intelligence platform that combines CRM, marketing automation, AI insights, and
          analytics to help you grow your business.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <Badge className={statusColors[feature.status as keyof typeof statusColors]}>
                      {feature.status}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">{feature.description}</p>

              <div className="space-y-2">
                <h4 className="font-medium text-sm text-gray-900">Key Benefits:</h4>
                <ul className="space-y-1">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardContent className="text-center p-8">
          <Star className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Ready to Transform Your Business?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            ALVI CO CRM brings together all the tools you need to attract, convert, and retain customers. Start your
            journey to better business intelligence today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline">
              Schedule Demo
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
