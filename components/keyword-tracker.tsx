"use client"
import { Sidebar } from "./sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Search, TrendingUp, TrendingDown, Minus, Plus, Filter, Download, RefreshCw, Eye } from "lucide-react"

const keywords = [
  {
    id: 1,
    keyword: "CRM software",
    position: 3,
    previousPosition: 5,
    searchVolume: 12000,
    difficulty: 65,
    url: "/crm-software",
    traffic: 2400,
    change: "up",
  },
  {
    id: 2,
    keyword: "business automation tools",
    position: 8,
    previousPosition: 12,
    searchVolume: 8500,
    difficulty: 58,
    url: "/automation",
    traffic: 1200,
    change: "up",
  },
  {
    id: 3,
    keyword: "lead generation software",
    position: 15,
    previousPosition: 13,
    searchVolume: 15000,
    difficulty: 72,
    url: "/lead-generation",
    traffic: 800,
    change: "down",
  },
  {
    id: 4,
    keyword: "sales pipeline management",
    position: 6,
    previousPosition: 6,
    searchVolume: 5400,
    difficulty: 45,
    url: "/sales-pipeline",
    traffic: 1800,
    change: "same",
  },
  {
    id: 5,
    keyword: "customer relationship management",
    position: 12,
    previousPosition: 18,
    searchVolume: 22000,
    difficulty: 78,
    url: "/customer-management",
    traffic: 1500,
    change: "up",
  },
]

export function KeywordTracker() {
  const { toast } = useToast()

  const handleAddKeyword = () => {
    toast({
      title: "Add Keyword",
      description: "Keyword tracking form would open here",
    })
  }

  const handleRefresh = () => {
    toast({
      title: "Refreshed",
      description: "Keyword rankings updated successfully",
    })
  }

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Keyword data is being exported",
    })
  }

  const handleFilter = () => {
    toast({
      title: "Filter Applied",
      description: "Showing filtered keyword results",
    })
  }

  const getTrendIcon = (change: string, position: number, previousPosition: number) => {
    if (change === "up") return <TrendingUp className="h-4 w-4 text-green-600" />
    if (change === "down") return <TrendingDown className="h-4 w-4 text-red-600" />
    return <Minus className="h-4 w-4 text-gray-600" />
  }

  const getTrendColor = (change: string) => {
    if (change === "up") return "text-green-600"
    if (change === "down") return "text-red-600"
    return "text-gray-600"
  }

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty >= 70) return "bg-red-100 text-red-800"
    if (difficulty >= 50) return "bg-yellow-100 text-yellow-800"
    return "bg-green-100 text-green-800"
  }

  const getPositionChange = (current: number, previous: number) => {
    const change = previous - current
    if (change > 0) return `+${change}`
    if (change < 0) return change.toString()
    return "0"
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 lg:ml-64">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Keyword Rank Tracker</h1>
                <p className="text-gray-600 mt-2">Monitor your search engine rankings and SEO performance</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={handleRefresh}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
                <Button onClick={handleAddKeyword}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Keyword
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tracked Keywords</CardTitle>
                <Search className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">47</div>
                <p className="text-xs text-muted-foreground">5 added this week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg. Position</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8.2</div>
                <p className="text-xs text-muted-foreground">+2.1 from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Traffic</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8,700</div>
                <p className="text-xs text-muted-foreground">Monthly organic visits</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Top 10 Keywords</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">+3 from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Keywords Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Keyword Rankings</CardTitle>
                  <CardDescription>Track your search engine positions and performance</CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" onClick={handleFilter}>
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleExport}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {keywords.map((keyword) => (
                  <div
                    key={keyword.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getTrendIcon(keyword.change, keyword.position, keyword.previousPosition)}
                        <div>
                          <h4 className="font-semibold">{keyword.keyword}</h4>
                          <p className="text-sm text-gray-600">{keyword.url}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-lg font-bold">{keyword.position}</p>
                        <p className="text-xs text-gray-600">Position</p>
                        <p className={`text-xs ${getTrendColor(keyword.change)}`}>
                          {getPositionChange(keyword.position, keyword.previousPosition)}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium">{keyword.searchVolume.toLocaleString()}</p>
                        <p className="text-xs text-gray-600">Volume</p>
                      </div>
                      <div className="text-center">
                        <Badge className={getDifficultyColor(keyword.difficulty)}>{keyword.difficulty}%</Badge>
                        <p className="text-xs text-gray-600 mt-1">Difficulty</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium">{keyword.traffic}</p>
                        <p className="text-xs text-gray-600">Traffic</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
