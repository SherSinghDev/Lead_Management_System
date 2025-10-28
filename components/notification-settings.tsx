"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Bell, Mail } from "lucide-react"

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    emailOnNewLead: true,
    emailOnStatusChange: true,
    dailySummary: true,
    summaryTime: "09:00",
    notificationEmail: "",
  })
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // Save settings to localStorage or API
      localStorage.setItem("notificationSettings", JSON.stringify(settings))
      alert("Settings saved successfully!")
    } catch (error) {
      console.error("Error saving settings:", error)
      alert("Failed to save settings")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notification Settings
        </CardTitle>
        <CardDescription>Configure how you receive notifications about new leads</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="new-lead" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email on New Lead
            </Label>
            <Switch
              id="new-lead"
              checked={settings.emailOnNewLead}
              onCheckedChange={(checked) => setSettings({ ...settings, emailOnNewLead: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="status-change">Email on Status Change</Label>
            <Switch
              id="status-change"
              checked={settings.emailOnStatusChange}
              onCheckedChange={(checked) => setSettings({ ...settings, emailOnStatusChange: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="daily-summary">Daily Summary Email</Label>
            <Switch
              id="daily-summary"
              checked={settings.dailySummary}
              onCheckedChange={(checked) => setSettings({ ...settings, dailySummary: checked })}
            />
          </div>

          {settings.dailySummary && (
            <div className="ml-6">
              <Label htmlFor="summary-time">Summary Time</Label>
              <Input
                id="summary-time"
                type="time"
                value={settings.summaryTime}
                onChange={(e) => setSettings({ ...settings, summaryTime: e.target.value })}
              />
            </div>
          )}

          <div>
            <Label htmlFor="notification-email">Notification Email</Label>
            <Input
              id="notification-email"
              type="email"
              placeholder="admin@example.com"
              value={settings.notificationEmail}
              onChange={(e) => setSettings({ ...settings, notificationEmail: e.target.value })}
            />
          </div>
        </div>

        <Button onClick={handleSave} disabled={isSaving} className="w-full">
          {isSaving ? "Saving..." : "Save Settings"}
        </Button>
      </CardContent>
    </Card>
  )
}
