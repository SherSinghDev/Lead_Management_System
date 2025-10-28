import useSWR from "swr"
import { leadsApi } from "@/lib/api-client"

export function useLeads(filters?: { status?: string; source?: string }) {
  const { data, error, isLoading, mutate } = useSWR(["leads", filters], () => leadsApi.getAll(filters), {
    revalidateOnFocus: false,
  })

  return {
    leads: data || [],
    isLoading,
    error,
    mutate,
  }
}

export function useLeadStats() {
  const { data, error, isLoading, mutate } = useSWR("lead-stats", () => leadsApi.getStats(), {
    revalidateOnFocus: false,
  })

  return {
    stats: data,
    isLoading,
    error,
    mutate,
  }
}
