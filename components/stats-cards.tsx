"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, TrendingUp, CheckCircle, AlertCircle } from "lucide-react"

interface StatsCardsProps {
  stats: {
    total: number
    new: number
    contacted: number
    qualified: number
    converted: number
    lost: number
    bySource: {
      website: number
      meta: number
      google: number
    }
  }
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Leads",
      value: stats.total,
      icon: Users,
      color: "text-primary",
    },
    {
      title: "New Leads",
      value: stats.new,
      icon: AlertCircle,
      color: "text-blue-500",
    },
    {
      title: "Qualified",
      value: stats.qualified,
      icon: CheckCircle,
      color: "text-green-500",
    },
    {
      title: "Converted",
      value: stats.converted,
      icon: TrendingUp,
      color: "text-accent",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <Icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
