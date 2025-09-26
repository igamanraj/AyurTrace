import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Play, ExternalLink } from "lucide-react"

export function DemoSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-primary/20 shadow-2xl">
            <CardHeader className="text-center pb-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center">
                <img src="/ashwagandha-plant-icon.jpg" alt="Ashwagandha" className="w-12 h-12" />
              </div>
              <CardTitle className="text-3xl md:text-4xl font-bold text-balance">
                Live Pilot: Ashwagandha Traceability
              </CardTitle>
              <CardDescription className="text-lg mt-4 text-pretty leading-relaxed">
                Experience our first pilot species: <strong>Ashwagandha (Withania somnifera)</strong>. Track a herb's
                complete journey from collection to consumer scan.
              </CardDescription>
            </CardHeader>

            <CardContent className="text-center space-y-8">
              <div className="bg-muted/50 rounded-lg p-8">
                <h3 className="text-xl font-semibold mb-4">Interactive Demo Available</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  See how our blockchain system tracks Ashwagandha from a specific farm in Karnataka through processing,
                  quality testing, and final packaging.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="group">
                    <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                    <a href="https://ayur-trace-six.vercel.app">
                    Watch Live Demo
                    </a>
                  </Button>

                  <Button variant="outline" size="lg" className="group bg-transparent">
                    <ExternalLink className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    <a href="https://ayur-trace-six.vercel.app/qr-verification">
                    Try Interactive Scan
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
