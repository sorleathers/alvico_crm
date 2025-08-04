"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, TrendingUp, TrendingDown, Minus, Target, Eye, BarChart3 } from "lucide-react"
import { AddKeywordModal } from "@/components/modals/add-keyword-modal"
import { FilterModal } from "@/components/modals/filter-modal"
import { ExportModal } from "@/components/modals/export-modal"
import { useToast } from "@/hooks/use-toast"

const keywords = [
  {
    id: 1,
    keyword: "CRM software",
    position: 3,
    previousPosition: 5,
    searchVolume: 12000,
    difficulty: 65,
    url: "/crm-software",
    traffic: 450,
  },
  {
    id: 2,
    keyword: "sales automation",
    position: 8,
    previousPosition: 6,
    searchVolume: 8500,
    difficulty: 58,
    url: "/sales-automation",
    traffic: 180,
  },
  {
    id: 3,
    keyword: "lead management",
    position: 12,
    previousPosition: 12,
    searchVolume: 6200,
    difficulty: 52,
    url: "/lead-management",
    traffic: 95,
  },
  {
    id: 4,
    keyword: "customer relationship management",
    position: 1,
    previousPosition: 2,
    searchVolume: 15000,
    difficulty: 72,
    url: "/customer-relationship-management",
    traffic: 850,
  },
  {
    id: 5,
    keyword: "pipeline management",
    position: 15,
    previousPosition: 18,
    searchVolume: 4100,
    difficulty: 45,
    url: "/pipeline-management",
    traffic: 65,
  },
]

function getPositionChange(current: number, previous: number) {
  if (current < previous) return { type: "up", value: previous - current }
  if (current > previous) return { type: "down", value: current - previous }
  return { type: "same", value: 0 }
}

function getDifficultyColor(difficulty: number) {
  if (difficulty >= 70) return "bg-red-500"
  if (difficulty >= 50) return "bg-yellow-500"
  return "bg-green-500"
}

export function KeywordTracker() {
  const [filteredKeywords, setFilteredKeywords] = useState(keywords)
  const [searchTerm, setSearchTerm] = useState("")
  const { toast } = useToast()

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    const filtered = keywords.filter((keyword) => keyword.keyword.toLowerCase().includes(term.toLowerCase()))
    setFilteredKeywords(filtered)

    if (term) {
      toast({
        title: "Search Applied",
        description: `Found ${filtered.length} keywords matching "${term}"`,
      })
    }
  }

  const handleApplyFilters = (filters: any) => {
    setFilteredKeywords(keywords)
    toast({
      title: "Filters Applied",
      description: "Keyword data has been filtered based on your criteria.",
    })
  }

  const exportFields = [
    "Keyword",
    "Position",
    "Previous Position",
    "Search Volume",
    "Difficulty",
    "URL",
    "Traffic",
    "Change",
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Keyword Rank Tracker</h1>
          <p className="text-gray-600">Monitor your search engine rankings and performance</p>
        </div>
        <div className="flex space-x-2">
          <FilterModal onApplyFilters={handleApplyFilters} />
          <ExportModal title="Keyword Data" data={exportFields} />
          <AddKeywordModal />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast({ title: "Total Keywords", description: "247 keywords being tracked" })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Keywords</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">247</div>
            <p className="text-xs text-muted-foreground">+12 added this week</p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast({ title: "Average Position", description: "Average ranking position: 8.4" })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Position</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.4</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
              +1.2 from last week
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => toast({ title: "Top 10 Rankings", description: "34 keywords ranking in top 10" })}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top 10 Rankings</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
            <p className="text-xs text-muted-foreground">13.8% of total keywords</p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() =>
            toast({ title: "Organic Traffic", description: "1,640 estimated monthly visits from keywords" })
          }
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Organic Traffic</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,640</div>
            <p className="text-xs text-muted-foreground">Monthly estimated visits</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search keywords..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>
            <Button
              variant="outline"
              onClick={() =>
                toast({ title: "Bulk Actions", description: "Select keywords to perform bulk operations" })
              }
            >
              Bulk Actions
            </Button>
            <Button
              variant="outline"
              onClick={() => toast({ title: "Refresh Data", description: "Keyword rankings are being updated..." })}
            >
              Refresh Rankings
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Keywords Table */}
      <Card>
        <CardHeader>
          <CardTitle>Keyword Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredKeywords.map((keyword) => {
              const change = getPositionChange(keyword.position, keyword.previousPosition)
              return (
                <div
                  key={keyword.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <h3
                      className="font-medium cursor-pointer hover:text-blue-600"
                      onClick={() =>
                        toast({ title: keyword.keyword, description: `Keyword details for "${keyword.keyword}"` })
                      }
                    >
                      {keyword.keyword}
                    </h3>
                    <p
                      className="text-sm text-gray-600 cursor-pointer hover:text-blue-600"
                      onClick={() =>
                        toast({ title: "Target URL", description: `This keyword targets: ${keyword.url}` })
                      }
                    >
                      {keyword.url}
                    </p>
                  </div>

                  <div className="flex items-center space-x-6">
                    <div
                      className="text-center cursor-pointer hover:bg-gray-100 p-2 rounded"
                      onClick={() =>
                        toast({ title: "Position Details", description: `Current position: #${keyword.position}` })
                      }
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold">#{keyword.position}</span>
                        {change.type === "up" && (
                          <div className="flex items-center text-green-600">
                            <TrendingUp className="h-4 w-4" />
                            <span className="text-sm">+{change.value}</span>
                          </div>
                        )}
                        {change.type === "down" && (
                          <div className="flex items-center text-red-600">
                            <TrendingDown className="h-4 w-4" />
                            <span className="text-sm">-{change.value}</span>
                          </div>
                        )}
                        {change.type === "same" && <Minus className="h-4 w-4 text-gray-400" />}
                      </div>
                      <p className="text-xs text-gray-600">Position</p>
                    </div>

                    <div
                      className="text-center cursor-pointer hover:bg-gray-100 p-2 rounded"
                      onClick={() =>
                        toast({
                          title: "Search Volume",
                          description: `${keyword.searchVolume.toLocaleString()} monthly searches`,
                        })
                      }
                    >
                      <p className="font-medium">{keyword.searchVolume.toLocaleString()}</p>
                      <p className="text-xs text-gray-600">Volume</p>
                    </div>

                    <div
                      className="text-center cursor-pointer hover:bg-gray-100 p-2 rounded"
                      onClick={() =>
                        toast({
                          title: "Keyword Difficulty",
                          description: `Difficulty score: ${keyword.difficulty}/100`,
                        })
                      }
                    >
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${getDifficultyColor(keyword.difficulty)}`}></div>
                        <span className="font-medium">{keyword.difficulty}</span>
                      </div>
                      <p className="text-xs text-gray-600">Difficulty</p>
                    </div>

                    <div
                      className="text-center cursor-pointer hover:bg-gray-100 p-2 rounded"
                      onClick={() =>
                        toast({ title: "Organic Traffic", description: `${keyword.traffic} estimated monthly visits` })
                      }
                    >
                      <p className="font-medium">{keyword.traffic}</p>
                      <p className="text-xs text-gray-600">Traffic</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
