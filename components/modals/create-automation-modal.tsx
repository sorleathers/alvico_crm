"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Zap } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function CreateAutomationModal() {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    trigger: "",
    category: "",
  })
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.trigger) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Automation Created",
      description: `"${formData.name}" automation has been created successfully.`,
    })

    setFormData({ name: "", description: "", trigger: "", category: "" })
    setOpen(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Automation
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Zap className="mr-2 h-5 w-5" />
            Create New Automation
          </DialogTitle>
          <DialogDescription>Set up a new automated workflow to streamline your processes.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Automation Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="e.g., Welcome Email Sequence"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                placeholder="Describe what this automation does..."
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="trigger">Trigger *</Label>
              <Select value={formData.trigger} onValueChange={(value) => handleInputChange("trigger", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a trigger" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new-lead">New lead created</SelectItem>
                  <SelectItem value="lead-score">Lead score threshold</SelectItem>
                  <SelectItem value="email-opened">Email opened</SelectItem>
                  <SelectItem value="form-submitted">Form submitted</SelectItem>
                  <SelectItem value="page-visited">Page visited</SelectItem>
                  <SelectItem value="time-based">Time-based trigger</SelectItem>
                  <SelectItem value="demo-scheduled">Demo scheduled</SelectItem>
                  <SelectItem value="deal-stage">Deal stage changed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lead-nurturing">Lead Nurturing</SelectItem>
                  <SelectItem value="sales-follow-up">Sales Follow-up</SelectItem>
                  <SelectItem value="customer-onboarding">Customer Onboarding</SelectItem>
                  <SelectItem value="re-engagement">Re-engagement</SelectItem>
                  <SelectItem value="notifications">Notifications</SelectItem>
                  <SelectItem value="data-management">Data Management</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Automation</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
