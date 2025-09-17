import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Building2, Shield, ShoppingCart, Globe } from "lucide-react"

const impacts = [
  {
    icon: Users,
    title: "Farmers",
    description: "Fair pricing & recognition.",
    emoji: "🌱",
  },
  {
    icon: Building2,
    title: "Manufacturers",
    description: "Compliance & export readiness.",
    emoji: "🏭",
  },
  {
    icon: Shield,
    title: "Regulators",
    description: "Real-time monitoring & audit trails.",
    emoji: "🧪",
  },
  {
    icon: ShoppingCart,
    title: "Consumers",
    description: "Authentic, safe, sustainable products.",
    emoji: "🛒",
  },
  {
    icon: Globe,
    title: "Environment",
    description: "Conservation of biodiversity.",
    emoji: "🌍",
  },
]

export function ImpactSection() {
  return (
    <section className="py-24 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Creating Impact Across the Ecosystem</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Our platform benefits every stakeholder in the Ayurvedic supply chain, creating a sustainable and
            trustworthy ecosystem for all.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {impacts.map((impact, index) => (
            <Card
              key={index}
              className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <CardHeader className="pb-4">
                <div className="text-4xl mb-4">{impact.emoji}</div>
                <CardTitle className="text-xl flex items-center justify-center gap-2">
                  <impact.icon className="h-5 w-5 text-primary" />
                  {impact.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{impact.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
