"use client"

import { useState } from "react"
import axios from "axios"
import { NotificationSettings } from "@/components/notification-settings"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function SettingsPage() {
  const [status, setStatus] = useState({ meta: null, google: null, website: null })
  const [loading, setLoading] = useState({ meta: false, google: false, website: false })

  const handleTest = async (type: any) => {
    try {
      setLoading((prev) => ({ ...prev, [type]: true }))
      setStatus((prev) => ({ ...prev, [type]: null }))

      let url = ""
      if (type === "meta") url = "/api/integrations/meta/fetch"
      if (type === "google") url = "/api/integrations/google/fetch"
      if (type === "website") url = "/api/leads/test"

      const res = await axios.post(url)
      if (res.status === 200 || res.data.success) {
        setStatus((prev) => ({ ...prev, [type]: "success" }))
      } else {
        setStatus((prev) => ({ ...prev, [type]: "error" }))
      }
    } catch (err) {
      console.error("Error testing API:", err)
      setStatus((prev) => ({ ...prev, [type]: "error" }))
    } finally {
      setLoading((prev) => ({ ...prev, [type]: false }))
    }
  }



  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-primary">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account, API connections, and notification preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <NotificationSettings />

          {/* API Integrations */}
          <Card>
            <CardHeader>
              <CardTitle>API Integrations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">

              {/* Meta API */}
              <ApiCard
                title="Meta Ads API"
                description="Connect Facebook & Instagram lead forms for automatic imports."
                placeholder="Enter Meta Access Token"
                onTest={() => handleTest("meta")}
                status={status.meta}
                loading={loading.meta}
              />

              {/* Google API */}
              <ApiCard
                title="Google Ads API"
                description="Link Google Ads lead forms to import campaigns & keyword data."
                placeholder="Enter Google Client ID"
                onTest={() => handleTest("google")}
                status={status.google}
                loading={loading.google}
              />

              {/* Website Integration */}
              <ApiCard
                title="Website Integration"
                description="Configure your website webhook for lead form submissions."
                placeholder="https://yourdomain.com/api/leads"
                onTest={() => handleTest("website")}
                status={status.website}
                loading={loading.website}
              />
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Account Info */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Account Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">user@example.com</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account Created</p>
                <p className="font-medium">January 15, 2025</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Role</p>
                <p className="font-medium">Administrator</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

/* Reusable Component for API Cards */

interface obj1 { title: any, description: any, placeholder: any, onTest: any, status: any, loading: any }

function ApiCard({ title, description, placeholder, onTest, status, loading }: obj1) {
  const handleSave = async () => {
    alert("Api Settings saved successfully!")
    localStorage.setItem(title, JSON.stringify(value))
  }
  let myVal = localStorage?.getItem(title) || ""
  let [value, setValue] = useState(myVal)
  return (
    <div className="border rounded-lg p-4 bg-secondary/30 hover:bg-secondary/50 transition">
      <h3 className="text-lg font-semibold text-primary">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>

      <div className="space-y-2">
        <input
          onChange={(e: any) => setValue(e.target.value)}
          value={value}
          type="text"
          placeholder={placeholder}
          className="w-full border rounded-md p-2 text-sm focus:ring focus:ring-primary/20"
        />
        <div className="flex gap-2 mt-3">
          <button onClick={handleSave} className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition">
            Save
          </button>
          <button
            onClick={onTest}
            disabled={loading}
            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-md hover:bg-blue-200 transition disabled:opacity-50"
          >
            {loading ? "Testing..." : "Test Connection"}
          </button>
          {status === "success" && (
            <span className="text-green-600 font-medium ml-2">✅ Connected</span>
          )}
          {status === "error" && (
            <span className="text-red-600 font-medium ml-2">❌ Failed</span>
          )}
        </div>
      </div>
    </div>
  )
}
