"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Eye, MapPin, Clock, ExternalLink, Building, Globe, Users, TrendingUp } from "lucide-react"
import { FilterModal } from "@/components/modals/filter-modal"
import { ExportModal } from "@/components/modals/export-modal"
import { VisitorDetailsModal } from "@/components/modals/visitor-details-modal"
import { useToast } from "@/hooks/use-toast"

const visitors = [
  {
    id: 1,
    company: "Microsoft Corporation",
    location: "Redmond, WA",
    pages: 8,
    duration: "12m 34s",
    source: "Google Organic",
    timestamp: "2 minutes ago",
    isActive: true,
  },
  {
    id: 2,
    company: "Salesforce Inc",
    location: "San Francisco, CA",
    pages: 5,
    duration: "8m 12s",
    source: "LinkedIn",
    timestamp: "5 minutes ago",
    isActive: false,
  },
  {
    id: 3,
    company: "Adobe Systems",
    location: "San Jose, CA",
    pages: 12,
    duration: "18m 45s",
    source: "Direct",
    timestamp: "8 minutes ago",
    isActive: false,
  },
  {
    id: 4,
    company: "HubSpot Inc",
    location: "Cambridge, MA",
    pages: 3,
    duration: "4m 22s",
    source: "Google Ads",
    timestamp: "12 minutes ago",
    isActive: true,
  },
]

export function WebsiteVisitors() {
  const [filteredVisitors, setFilteredVisitors] = useState(visitors)
  const { toast } = useToast()

  const handleApplyFilters = (filters: any) => {
    setFilteredVisitors(visitors)
    toast({
      title: "Filters Applied",
      description: "Visitor data has been filtered based on your criteria.",
    })
  }

  const exportFields = [
    "Company",
    "Location",
    "Pages Viewed",
    "Session Duration",
    "Traffic Source",
    "First Seen",
    "Last Activity",
    "Industry",
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Website Visitors</h1>
          <p className="text-gray-600">Track and identify companies visiting your website</p>
        </div>
        <div className="flex space-x-2">
          <FilterModal onApplyFilters={handleApplyFilters} />
          <ExportModal title="Visitor Data" data={exportFields} />
          <Button onClick={() => toast({ title: "Data Refreshed", description: "Visitor data has been updated." })}>
            <ExternalLink className="mr-2 h-4 w-4" />
            Refresh Data
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast({ title: "Total Visitors", description: "1,247 unique visitors today" })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Visitors Today</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +18% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() =>
            toast({ title: "Identified Companies", description: "89 companies identified from IP addresses" })
          }
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Identified Companies</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">7.1% identification rate</p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast({ title: "Active Visitors", description: "23 companies currently browsing your site" })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">Companies browsing now</p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast({ title: "Session Duration", description: "Average time spent on your website" })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Session Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8m 34s</div>
            <p className="text-xs text-muted-foreground">+2m 12s from last week</p>
          </CardContent>
        </Card>
      </div>

      {/* Visitors Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Company Visitors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredVisitors.map((visitor) => (
              <div
                key={visitor.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <Avatar
                    className="cursor-pointer"
                    onClick={() =>
                      toast({ title: visitor.company, description: `Company profile for ${visitor.company}` })
                    }
                  >
                    <AvatarFallback>
                      <Building className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3
                        className="font-medium cursor-pointer hover:text-blue-600"
                        onClick={() =>
                          toast({ title: visitor.company, description: `Viewing details for ${visitor.company}` })
                        }
                      >
                        {visitor.company}
                      </h3>
                      {visitor.isActive && (
                        <Badge variant="default" className="bg-green-500">
                          <Eye className="h-3 w-3 mr-1" />
                          Live
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center text-sm text-gray-600 space-x-4">
                      <span
                        className="flex items-center cursor-pointer hover:text-blue-600"
                        onClick={() =>
                          toast({ title: "Location", description: `Company located in ${visitor.location}` })
                        }
                      >
                        <MapPin className="h-3 w-3 mr-1" />
                        {visitor.location}
                      </span>
                      <span
                        className="flex items-center cursor-pointer hover:text-blue-600"
                        onClick={() =>
                          toast({ title: "Traffic Source", description: `Visitor came from ${visitor.source}` })
                        }
                      >
                        <Globe className="h-3 w-3 mr-1" />
                        {visitor.source}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div
                    className="text-center cursor-pointer hover:bg-gray-100 p-2 rounded"
                    onClick={() =>
                      toast({ title: "Page Views", description: `${visitor.pages} pages viewed in this session` })
                    }
                  >
                    <p className="font-medium">{visitor.pages}</p>
                    <p className="text-xs text-gray-600">Pages</p>
                  </div>

                  <div
                    className="text-center cursor-pointer hover:bg-gray-100 p-2 rounded"
                    onClick={() =>
                      toast({ title: "Session Duration", description: `Session lasted ${visitor.duration}` })
                    }
                  >
                    <p className="font-medium">{visitor.duration}</p>
                    <p className="text-xs text-gray-600">Duration</p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-600">{visitor.timestamp}</p>
                  </div>

                  <VisitorDetailsModal visitor={visitor} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
