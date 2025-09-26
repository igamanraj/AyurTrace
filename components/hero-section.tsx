import { Button } from "@/components/ui/button"
import { ArrowRight, QrCode } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('/ayurvedic-herbs-pattern-botanical-illustration.jpg')] bg-cover bg-center opacity-5" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold text-balance leading-tight">
            From Farm to Formula: <span className="text-primary">Trusted Traceability</span> for Ayurvedic Herbs
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            A blockchain-based system ensuring authenticity, sustainability, and transparency in Ayurvedic herb
            sourcing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button size="lg" className="text-lg px-8 py-6 group">
              <a href="https://ayur-trace-six.vercel.app">
              Demo
              </a>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button variant="outline" size="lg" className="text-lg px-8 py-6 group bg-transparent">
              <QrCode className="mr-2 h-5 w-5" />
              <a href="https://ayur-trace-six.vercel.app/qr-verification">
              Scan a QR Demo
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
