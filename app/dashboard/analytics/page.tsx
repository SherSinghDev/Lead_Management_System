"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { AnalyticsCharts } from "@/components/analytics-charts"
import { Download } from "lucide-react"

interface AnalyticsData {
  conversionRate: string | number
  statusDistribution: Record<string, number>
  leadsBySourceByDate: Record<string, Record<string, number>>
  avgResponseTime: string | number
  totalLeads: number
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await fetch("/api/analytics")
        if (!response.ok) throw new Error("Failed to fetch analytics")
        const analyticsData = await response.json()
        setData(analyticsData)
      } catch (error) {
        console.error("Error fetching analytics:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  const handleExportPDF = () => {
    alert("PDF export feature coming soon!")
  }

  const handleExportExcel = () => {
    if (!data) return

    const csvContent = [
      ["Lead Analytics Report"],
      ["Generated:", new Date().toLocaleDateString()],
      [],
      ["Metric", "Value"],
      ["Total Leads", data.totalLeads],
      ["Conversion Rate", `${data.conversionRate}%`],
      ["Avg Response Time", `${data.avgResponseTime} hours`],
      [],
      ["Status Distribution"],
      ...Object.entries(data.statusDistribution).map(([status, count]) => [status, count]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `lead-analytics-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
  }

  if (isLoading) {
    return <div className="p-8 text-center">Loading analytics...</div>
  }

  if (!data) {
    return <div className="p-8 text-center text-destructive">Failed to load analytics</div>
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Analytics & Reports</h1>
          <p className="text-muted-foreground">Track your lead performance and metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportExcel}>
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline" onClick={handleExportPDF}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      <AnalyticsCharts data={data} />
    </div>
  )
}
