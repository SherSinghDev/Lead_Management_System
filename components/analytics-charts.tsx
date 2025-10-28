"use client"

import {
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AnalyticsData {
  conversionRate: string | number
  statusDistribution: Record<string, number>
  leadsBySourceByDate: Record<string, Record<string, number>>
  avgResponseTime: string | number
  totalLeads: number
}

interface AnalyticsChartsProps {
  data: AnalyticsData
}

const COLORS = ["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#ef4444"]

export function AnalyticsCharts({ data }: AnalyticsChartsProps) {
  // Prepare data for status distribution pie chart
  const statusData = Object.entries(data.statusDistribution).map(([key, value]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    value,
  }))

  // Prepare data for leads by source line chart
  const lineChartData = Object.entries(data.leadsBySourceByDate)
    .sort(([dateA], [dateB]) => new Date(dateA).getTime() - new Date(dateB).getTime())
    .slice(-30) // Last 30 days
    .map(([date, sources]) => ({
      date,
      website: sources.website || 0,
      meta: sources.meta || 0,
      google: sources.google || 0,
    }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Lead Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Key Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-b pb-4">
            <p className="text-sm text-muted-foreground">Conversion Rate</p>
            <p className="text-3xl font-bold text-primary">{data.conversionRate}%</p>
          </div>
          <div className="border-b pb-4">
            <p className="text-sm text-muted-foreground">Total Leads</p>
            <p className="text-3xl font-bold text-accent">{data.totalLeads}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Avg Response Time</p>
            <p className="text-3xl font-bold text-secondary">{data.avgResponseTime} hours</p>
          </div>
        </CardContent>
      </Card>

      {/* Leads by Source Over Time */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Leads by Source (Last 30 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="website" stroke="#3b82f6" />
              <Line type="monotone" dataKey="meta" stroke="#8b5cf6" />
              <Line type="monotone" dataKey="google" stroke="#ec4899" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
