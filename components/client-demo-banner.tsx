"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Presentation, Eye, Clock, Users, Star, Building2, ArrowRight } from "lucide-react"

export function ClientDemoBanner() {
  return (
    <Card className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white border-0 mb-6">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
          {/* Left Content */}
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-full">
              <Building2 className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <h2 className="text-2xl font-bold">ALVI CO CRM</h2>
                <Badge className="bg-yellow-500 text-yellow-900 hover:bg-yellow-400">
                  <Star className="h-3 w-3 mr-1" />
                  DEMO MODE
                </Badge>
              </div>
              <p className="text-blue-100">Complete Business Intelligence Platform - Live Demo</p>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
            {/* Demo Stats */}
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <Eye className="h-4 w-4" />
                <span>Interactive Demo</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>5 min tour</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>All features</span>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              className="bg-white text-blue-600 hover:bg-blue-50 font-semibold"
              onClick={() => window.open("/setup", "_blank")}
            >
              <Presentation className="h-4 w-4 mr-2" />
              Start Your Setup
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-4 pt-4 border-t border-white/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold">8</div>
              <div className="text-xs text-blue-100">Core Modules</div>
            </div>
            <div>
              <div className="text-2xl font-bold">50+</div>
              <div className="text-xs text-blue-100">Integrations</div>
            </div>
            <div>
              <div className="text-2xl font-bold">AI</div>
              <div className="text-xs text-blue-100">Powered Insights</div>
            </div>
            <div>
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-xs text-blue-100">Support Ready</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
