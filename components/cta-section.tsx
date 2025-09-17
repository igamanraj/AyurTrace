import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold text-balance leading-tight">
            Building Trust in Ayurveda with Technology
          </h2>

          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto text-pretty leading-relaxed">
            Join the revolution in Ayurvedic herb traceability. Be part of a transparent, sustainable future for
            traditional medicine.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6 group bg-white text-primary hover:bg-white/90"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Join the Pilot
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 group border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              Request a Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
