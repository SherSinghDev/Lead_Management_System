export interface User {
  _id?: string
  email: string
  password: string
  name: string
  createdAt: Date
}

export interface Lead {
  _id?: string
  name: string
  email: string
  phone?: string
  service: string
  source: "website" | "meta" | "google"
  status: "new" | "contacted" | "qualified" | "converted" | "lost"
  assignedTo?: string
  notes?: string
  createdAt: Date
  updatedAt: Date
  campaignId?: string
  campaignName?: string
}

export interface LeadStats {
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
