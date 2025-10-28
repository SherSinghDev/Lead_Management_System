"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLeads, useLeadStats } from "@/hooks/use-leads"
import { leadsApi, authApi } from "@/lib/api-client"
import { LeadTable } from "@/components/lead-table"
import { StatsCards } from "@/components/stats-cards"
import { LeadModal } from "@/components/lead-modal"
import { Plus, LogOut, Search } from "lucide-react"

export default function Dashboard() {
  const router = useRouter()
  const [statusFilter, setStatusFilter] = useState("all")
  const [sourceFilter, setSourceFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLead, setSelectedLead] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const { leads, mutate: mutateLeads } = useLeads({
    status: statusFilter === "all" ? undefined : statusFilter,
    source: sourceFilter === "all" ? undefined : sourceFilter,
  })
  const { stats } = useLeadStats()

  const filteredLeads = leads.filter(
    (lead: any) =>
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddLead = async (leadData: any) => {
    setIsLoading(true)
    try {
      await leadsApi.create(leadData)
      await mutateLeads()
      setIsModalOpen(false)
      setSelectedLead(null)
    } catch (error) {
      console.error("Error adding lead:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEditLead = async (leadData: any) => {
    setIsLoading(true)
    try {
      await leadsApi.update(leadData._id, leadData)
      await mutateLeads()
      setIsModalOpen(false)
      setSelectedLead(null)
    } catch (error) {
      console.error("Error updating lead:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteLead = async (id: string) => {
    if (confirm("Are you sure you want to delete this lead?")) {
      try {
        await leadsApi.delete(id)
        await mutateLeads()
      } catch (error) {
        console.error("Error deleting lead:", error)
      }
    }
  }

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await leadsApi.update(id, { status })
      await mutateLeads()
    } catch (error) {
      console.error("Error updating status:", error)
    }
  }

  const handleLogout = async () => {
    try {
      await authApi.logout()
      router.push("/")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary">Lead Management System</h1>
            <p className="text-muted-foreground text-sm">Manage all your leads in one place</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        {stats && <StatsCards stats={stats} />}

        {/* Filters and Actions */}
        <div className="mt-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <label className="text-sm font-medium">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="converted">Converted</SelectItem>
                  <SelectItem value="lost">Lost</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-full md:w-48">
              <label className="text-sm font-medium">Source</label>
              <Select value={sourceFilter} onValueChange={setSourceFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Sources" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="website">Website</SelectItem>
                  <SelectItem value="meta">Meta Ads</SelectItem>
                  <SelectItem value="google">Google Ads</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={() => setIsModalOpen(true)} className="w-full md:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add Lead
            </Button>
          </div>
        </div>

        {/* Leads Table */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>All Leads ({filteredLeads.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <LeadTable
                leads={filteredLeads}
                onEdit={(lead) => {
                  setSelectedLead(lead)
                  setIsModalOpen(true)
                }}
                onDelete={handleDeleteLead}
                onStatusChange={handleStatusChange}
              />
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Lead Modal */}
      <LeadModal
        open={isModalOpen}
        lead={selectedLead}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedLead(null)
        }}
        onSave={selectedLead ? handleEditLead : handleAddLead}
        isLoading={isLoading}
      />
    </div>
  )
}
