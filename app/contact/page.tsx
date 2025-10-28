import { LeadCaptureForm } from "@/components/lead-capture-form"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Contact Us</h1>
          <p className="text-lg text-muted-foreground">
            Have a question or interested in our services? We'd love to hear from you.
          </p>
        </div>
        <LeadCaptureForm />
      </div>
    </div>
  )
}
