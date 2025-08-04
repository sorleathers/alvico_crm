"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle, Mail, Building2, Users, Zap, BarChart3 } from "lucide-react"

const steps = [
  {
    id: 1,
    title: "Company Information",
    description: "Tell us about your business",
    icon: Building2,
    fields: ["company", "website", "industry"],
  },
  {
    id: 2,
    title: "Contact Details",
    description: "How can we reach you?",
    icon: Mail,
    fields: ["email", "phone", "name"],
  },
  {
    id: 3,
    title: "Team Setup",
    description: "Configure your team access",
    icon: Users,
    fields: ["teamSize", "roles"],
  },
  {
    id: 4,
    title: "Integration Preferences",
    description: "Connect your existing tools",
    icon: Zap,
    fields: ["integrations"],
  },
]

export function SetupWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [formData, setFormData] = useState({
    company: "",
    website: "",
    industry: "",
    email: "",
    phone: "",
    name: "",
    teamSize: "",
    roles: "",
    integrations: [],
  })
  const { toast } = useToast()

  const progress = (completedSteps.length / steps.length) * 100

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCompletedSteps([...completedSteps, currentStep])
      setCurrentStep(currentStep + 1)
      toast({
        title: "Step Completed",
        description: `Step ${currentStep} has been saved successfully.`,
      })
    }
  }

  const handleComplete = () => {
    setCompletedSteps([...completedSteps, currentStep])
    toast({
      title: "Setup Complete!",
      description: "Welcome to ALVI CO CRM. Your account is ready to use.",
    })
  }

  const isStepCompleted = (stepId: number) => completedSteps.includes(stepId)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Building2 className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">Welcome to ALVI CO CRM</h1>
        </div>
        <p className="text-lg text-gray-600">
          Let's get your business intelligence platform set up in just a few minutes
        </p>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-700">Setup Progress</span>
            <span className="text-sm text-gray-500">
              {completedSteps.length} of {steps.length} completed
            </span>
          </div>
          <Progress value={progress} className="mb-4" />

          {/* Step Indicators */}
          <div className="flex justify-between">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center space-y-2">
                <div
                  className={`p-2 rounded-full ${
                    isStepCompleted(step.id)
                      ? "bg-green-100 text-green-600"
                      : currentStep === step.id
                        ? "bg-blue-100 text-blue-600"
                        : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {isStepCompleted(step.id) ? <CheckCircle className="h-5 w-5" /> : <step.icon className="h-5 w-5" />}
                </div>
                <div className="text-center">
                  <p className="text-xs font-medium text-gray-900">{step.title}</p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Current Step Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              {React.createElement(steps[currentStep - 1]?.icon || Building2, {
                className: "h-6 w-6 text-blue-600",
              })}
            </div>
            <div>
              <CardTitle>
                Step {currentStep}: {steps[currentStep - 1]?.title}
              </CardTitle>
              <p className="text-sm text-gray-600">{steps[currentStep - 1]?.description}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Company Information */}
          {currentStep === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="company">Company Name *</Label>
                <Input
                  id="company"
                  placeholder="ALVI CO"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  placeholder="https://alvico.com"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  placeholder="Technology, Healthcare, Finance, etc."
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* Step 2: Contact Details */}
          {currentStep === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@alvico.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>
          )}

          {/* Step 3: Team Setup */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="teamSize">Team Size</Label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={formData.teamSize}
                  onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                >
                  <option value="">Select team size</option>
                  <option value="1-5">1-5 people</option>
                  <option value="6-20">6-20 people</option>
                  <option value="21-50">21-50 people</option>
                  <option value="50+">50+ people</option>
                </select>
              </div>
              <div>
                <Label htmlFor="roles">Primary Use Case</Label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={formData.roles}
                  onChange={(e) => setFormData({ ...formData, roles: e.target.value })}
                >
                  <option value="">Select primary use case</option>
                  <option value="sales">Sales Management</option>
                  <option value="marketing">Marketing Automation</option>
                  <option value="analytics">Business Analytics</option>
                  <option value="all">All Features</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 4: Integration Preferences */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">Select the tools you'd like to integrate with ALVI CO CRM:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  "Google Analytics",
                  "Facebook Ads",
                  "Google Ads",
                  "Mailchimp",
                  "Salesforce",
                  "HubSpot",
                  "Zapier",
                  "Slack",
                  "Microsoft Teams",
                ].map((integration) => (
                  <div key={integration} className="flex items-center space-x-2">
                    <input type="checkbox" id={integration} className="rounded" />
                    <Label htmlFor={integration} className="text-sm">
                      {integration}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
            >
              Previous
            </Button>

            {currentStep < steps.length ? (
              <Button onClick={handleNext}>Next Step</Button>
            ) : (
              <Button onClick={handleComplete} className="bg-green-600 hover:bg-green-700">
                Complete Setup
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <BarChart3 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-semibold">Complete CRM</h3>
            <p className="text-sm text-gray-600">Manage your entire sales pipeline</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Zap className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-semibold">Smart Automation</h3>
            <p className="text-sm text-gray-600">Automate repetitive tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <h3 className="font-semibold">Team Collaboration</h3>
            <p className="text-sm text-gray-600">Work together seamlessly</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
