"use client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Trash2, Edit2 } from "lucide-react"

interface Lead {
  _id: string
  name: string
  email: string
  phone?: string
  service: string
  source: "website" | "meta" | "google"
  status: "new" | "contacted" | "qualified" | "converted" | "lost"
  createdAt: string
}

interface LeadTableProps {
  leads: Lead[]
  onEdit: (lead: Lead) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: string) => void
}

const statusColors = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-yellow-100 text-yellow-800",
  qualified: "bg-purple-100 text-purple-800",
  converted: "bg-green-100 text-green-800",
  lost: "bg-red-100 text-red-800",
}

const sourceColors = {
  website: "bg-primary/10 text-primary",
  meta: "bg-accent/10 text-accent",
  google: "bg-secondary/10 text-secondary",
}

export function LeadTable({ leads, onEdit, onDelete, onStatusChange }: LeadTableProps) {
  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted">
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Service</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                No leads found
              </TableCell>
            </TableRow>
          ) : (
            leads.map((lead) => (
              <TableRow key={lead._id} className="hover:bg-muted/50">
                <TableCell className="font-medium">{lead.name}</TableCell>
                <TableCell>{lead.email}</TableCell>
                <TableCell>{lead.service}</TableCell>
                <TableCell>
                  <Badge className={sourceColors[lead.source]}>{lead.source}</Badge>
                </TableCell>
                <TableCell>
                  <Badge className={statusColors[lead.status]}>{lead.status}</Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(lead.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(lead)}>
                        <Edit2 className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onStatusChange(lead._id, "contacted")}>
                        Mark Contacted
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onStatusChange(lead._id, "qualified")}>
                        Mark Qualified
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onStatusChange(lead._id, "converted")}>
                        Mark Converted
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onDelete(lead._id)} className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
