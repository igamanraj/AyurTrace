import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, FlaskConical, Database, QrCode, Scan } from "lucide-react"

const steps = [
  {
    icon: MapPin,
    title: "Geo-Tagged Collection",
    description: "Farmers collect herbs using GPS-enabled app.",
    step: "01",
  },
  {
    icon: FlaskConical,
    title: "Processing & Testing",
    description: "Labs and processors add quality & handling data.",
    step: "02",
  },
  {
    icon: Database,
    title: "Blockchain Ledger",
    description: "Every step recorded immutably.",
    step: "03",
  },
  {
    icon: QrCode,
    title: "Smart QR Label",
    description: "Unique code generated for each batch/product.",
    step: "04",
  },
  {
    icon: Scan,
    title: "Consumer Scan",
    description: "Customers verify authenticity instantly.",
    step: "05",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            A seamless five-step process that transforms traditional herb sourcing into a transparent, technology-driven
            supply chain.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="border-2 border-primary/20 hover:border-primary/40 transition-colors duration-300">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center relative">
                    <step.icon className="h-8 w-8 text-secondary" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-center text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30 transform -translate-y-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
