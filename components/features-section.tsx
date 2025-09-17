import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Link, Smartphone, QrCode, FileCheck, Leaf } from "lucide-react"

const features = [
  {
    icon: Link,
    title: "End-to-End Traceability",
    description: "Immutable blockchain records from geo-tagged harvest to final product.",
  },
  {
    icon: FileCheck,
    title: "Smart Contracts",
    description: "Automated validation of geo-fencing, seasonal rules, and quality checks.",
  },
  {
    icon: Smartphone,
    title: "Farmer-Friendly",
    description: "Mobile DApp & SMS support for rural collectors, even offline.",
  },
  {
    icon: QrCode,
    title: "Consumer Trust",
    description: "QR code scan reveals origin, lab results, and sustainability proof.",
  },
  {
    icon: Shield,
    title: "Regulatory Compliance",
    description: "Streamlined certification aligned with AYUSH & NMPB guidelines.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Prevents over-harvesting and promotes biodiversity conservation.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Revolutionizing Ayurvedic Supply Chain</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Our blockchain-powered platform ensures every herb's journey is transparent, traceable, and trustworthy from
            source to consumer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
