"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building, MapPin, Clock, Globe, Eye, Phone, Mail } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface VisitorDetailsModalProps {
  visitor: {
    company: string
    location: string
    pages: number
    duration: string
    source: string
    timestamp: string
    isActive: boolean
  }
}

export function VisitorDetailsModal({ visitor }: VisitorDetailsModalProps) {
  const [open, setOpen] = useState(false)
  const { toast } = useToast()

  const handleAction = (action: string) => {
    toast({
      title: `${action} Action`,
      description: `${action} initiated for ${visitor.company}`,
    })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          View Details
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Building className="h-5 w-5" />
            <span>{visitor.company}</span>
            {visitor.isActive && (
              <Badge variant="default" className="bg-green-500">
                <Eye className="h-3 w-3 mr-1" />
                Live
              </Badge>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-sm">{visitor.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-gray-500" />
                <span className="text-sm">{visitor.source}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-gray-500" />
                <span className="text-sm">{visitor.duration} session</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-2xl font-bold">{visitor.pages}</p>
                <p className="text-sm text-gray-600">Pages viewed</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Last seen: {visitor.timestamp}</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold mb-3">Recent Page Views</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>/pricing</span>
                <span className="text-gray-500">2 min ago</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>/features</span>
                <span className="text-gray-500">5 min ago</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>/about</span>
                <span className="text-gray-500">8 min ago</span>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-semibold mb-3">Company Information</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Industry</p>
                <p>Technology</p>
              </div>
              <div>
                <p className="text-gray-600">Size</p>
                <p>1,000-5,000 employees</p>
              </div>
              <div>
                <p className="text-gray-600">Revenue</p>
                <p>$100M - $500M</p>
              </div>
              <div>
                <p className="text-gray-600">Website</p>
                <p>www.{visitor.company.toLowerCase().replace(" ", "")}.com</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={() => handleAction("Add to CRM")}>
              Add to CRM
            </Button>
            <Button variant="outline" onClick={() => handleAction("Send Email")}>
              <Mail className="h-4 w-4 mr-2" />
              Send Email
            </Button>
            <Button onClick={() => handleAction("Call")}>
              <Phone className="h-4 w-4 mr-2" />
              Call Company
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
