"use client"

import { Badge } from "@/components/ui/badge"
import { Database } from "lucide-react"

export function DemoDataIndicator() {
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Badge variant="outline" className="bg-white shadow-lg border-blue-200">
        <Database className="h-3 w-3 mr-1" />
        Demo Data
      </Badge>
    </div>
  )
}
