"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy, ExternalLink, Zap, Globe, Rocket } from "lucide-react"

const deploymentOptions = [
  {
    name: "Vercel",
    description: "Deploy in 2 minutes with automatic HTTPS",
    icon: Zap,
    time: "2 min",
    difficulty: "Easiest",
    steps: ["Push code to GitHub", "Connect GitHub to Vercel", "Click Deploy", "Get instant live URL"],
    url: "https://vercel.com",
    recommended: true,
  },
  {
    name: "Netlify",
    description: "Drag & drop deployment with custom domain",
    icon: Globe,
    time: "3 min",
    difficulty: "Easy",
    steps: ["Run 'npm run build'", "Drag 'out' folder to Netlify", "Get shareable URL", "Optional: Add custom domain"],
    url: "https://netlify.com",
    recommended: false,
  },
  {
    name: "Railway",
    description: "Full-stack deployment with database support",
    icon: Rocket,
    time: "5 min",
    difficulty: "Medium",
    steps: [
      "Connect GitHub repository",
      "Configure build settings",
      "Deploy with custom domain",
      "Add environment variables",
    ],
    url: "https://railway.app",
    recommended: false,
  },
]

export function DeploymentGuide() {
  const copyCommand = (command: string) => {
    navigator.clipboard.writeText(command)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Deploy Your CRM Demo</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Get a shareable link for your client in minutes. Choose the deployment option that works best for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {deploymentOptions.map((option, index) => (
          <Card key={index} className={`relative ${option.recommended ? "ring-2 ring-blue-500" : ""}`}>
            {option.recommended && <Badge className="absolute -top-2 left-4 bg-blue-500">Recommended</Badge>}
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <option.icon className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-lg">{option.name}</CardTitle>
                  <div className="flex space-x-2 mt-1">
                    <Badge variant="outline">{option.time}</Badge>
                    <Badge variant="outline">{option.difficulty}</Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">{option.description}</p>

              <div className="space-y-2 mb-4">
                <h4 className="font-medium text-sm">Steps:</h4>
                <ol className="text-sm space-y-1">
                  {option.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start space-x-2">
                      <span className="bg-gray-200 text-gray-700 rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                        {stepIndex + 1}
                      </span>
                      <span className="text-gray-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <Button className="w-full" asChild>
                <a href={option.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Deploy with {option.name}
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Commands */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Deploy Commands</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">1. Build the project:</h4>
              <div className="bg-gray-100 p-3 rounded-lg flex items-center justify-between">
                <code className="text-sm">npm run build</code>
                <Button size="sm" variant="outline" onClick={() => copyCommand("npm run build")}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-2">2. Push to GitHub:</h4>
              <div className="space-y-2">
                <div className="bg-gray-100 p-3 rounded-lg flex items-center justify-between">
                  <code className="text-sm">git add .</code>
                  <Button size="sm" variant="outline" onClick={() => copyCommand("git add .")}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <div className="bg-gray-100 p-3 rounded-lg flex items-center justify-between">
                  <code className="text-sm">git commit -m "CRM Demo Ready"</code>
                  <Button size="sm" variant="outline" onClick={() => copyCommand('git commit -m "CRM Demo Ready"')}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <div className="bg-gray-100 p-3 rounded-lg flex items-center justify-between">
                  <code className="text-sm">git push origin main</code>
                  <Button size="sm" variant="outline" onClick={() => copyCommand("git push origin main")}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sample URLs */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Your Demo Will Be Available At:</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4 text-green-600" />
              <span className="text-sm font-mono">https://your-crm-demo.vercel.app/demo</span>
            </div>
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4 text-green-600" />
              <span className="text-sm font-mono">https://your-crm-demo.netlify.app/demo</span>
            </div>
            <p className="text-sm text-green-700 mt-3">
              💡 <strong>Pro tip:</strong> Start your client at <code>/demo</code> for the best presentation experience!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
