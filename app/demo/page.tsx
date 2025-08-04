import { FeatureHighlights } from "@/components/feature-highlights"
import { DemoStats } from "@/components/demo-stats"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Play, Users, TrendingUp, Zap, Brain } from "lucide-react"
import Link from "next/link"

export default function DemoPage() {
  return (
    <div className="p-6 space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Welcome to ALVI CO CRM</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Experience the future of customer relationship management with our comprehensive platform that combines CRM,
          visitor tracking, automations, and AI-powered insights.
        </p>
        <div className="flex justify-center gap-4 mt-6">
          <Link href="/">
            <Button size="lg" className="gap-2">
              <Play className="h-5 w-5" />
              Start Interactive Demo
            </Button>
          </Link>
          <Link href="/how-it-works">
            <Button variant="outline" size="lg" className="gap-2 bg-transparent">
              How It Works
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Demo Stats */}
      <DemoStats />

      {/* Key Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="text-center">
          <CardHeader>
            <Users className="h-12 w-12 text-blue-600 mx-auto mb-2" />
            <CardTitle>CRM Management</CardTitle>
            <CardDescription>Complete customer relationship management with pipeline tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/">
              <Button variant="outline" className="w-full bg-transparent">
                View CRM Dashboard
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-2" />
            <CardTitle>Visitor Tracking</CardTitle>
            <CardDescription>Real-time website visitor identification and engagement tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/visitors">
              <Button variant="outline" className="w-full bg-transparent">
                View Visitors
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Zap className="h-12 w-12 text-purple-600 mx-auto mb-2" />
            <CardTitle>Automations</CardTitle>
            <CardDescription>Automated workflows and marketing campaigns for efficiency</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/automations">
              <Button variant="outline" className="w-full bg-transparent">
                View Automations
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Brain className="h-12 w-12 text-orange-600 mx-auto mb-2" />
            <CardTitle>AI Analysis</CardTitle>
            <CardDescription>AI-powered insights and predictive analytics for better decisions</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/ai-analysis">
              <Button variant="outline" className="w-full bg-transparent">
                View AI Analysis
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Feature Highlights */}
      <FeatureHighlights />

      {/* Call to Action */}
      <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-lg">
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
        <p className="text-xl mb-6">
          Join thousands of businesses using ALVI CO CRM to grow their revenue and streamline operations.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/setup">
            <Button size="lg" variant="secondary">
              Get Started Now
            </Button>
          </Link>
          <Link href="/how-it-works">
            <Button
              size="lg"
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
            >
              Learn More
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
