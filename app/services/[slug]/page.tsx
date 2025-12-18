import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { CheckCircle, ArrowRight, Phone, ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"

const services = {
  plumbing: {
    title: "Plumbing Services",
    description: "Complete plumbing solutions for residential and commercial properties",
    features: [
      "Leak detection and repair",
      "Pipe installation and replacement",
      "Drain cleaning and unclogging",
      "Water heater services",
      "Bathroom and kitchen plumbing",
      "Faucet and fixture installation",
      "Emergency plumbing repairs",
      "Sewer line services",
    ],
    benefits: [
      "Licensed and experienced plumbers",
      "Quick response time",
      "Quality parts and materials",
      "Transparent pricing",
      "Satisfaction guaranteed",
    ],
  },
  electrical: {
    title: "Electrical Services",
    description: "Safe and reliable electrical work by certified electricians",
    features: [
      "Electrical installations",
      "Wiring and rewiring",
      "Light fixture installation",
      "Circuit breaker repairs",
      "Electrical safety inspections",
      "Power outlet installation",
      "Ceiling fan installation",
      "Emergency electrical repairs",
    ],
    benefits: [
      "Certified electricians",
      "Code-compliant work",
      "Safety-first approach",
      "Energy-efficient solutions",
      "24/7 emergency service",
    ],
  },
  "ac-repair": {
    title: "AC Repair & Maintenance",
    description: "Keep your space comfortable with our cooling solutions",
    features: [
      "AC installation and replacement",
      "Regular maintenance services",
      "Emergency AC repairs",
      "Duct cleaning and sealing",
      "Energy efficiency optimization",
      "AC filter replacement",
      "Thermostat installation",
      "Refrigerant recharge",
    ],
    benefits: [
      "Expert AC technicians",
      "All brands serviced",
      "Preventive maintenance plans",
      "Energy-saving solutions",
      "Same-day service available",
    ],
  },
  painting: {
    title: "Painting Services",
    description: "Professional interior and exterior painting",
    features: [
      "Interior wall painting",
      "Exterior facade painting",
      "Texture and decorative finishes",
      "Color consultation",
      "Surface preparation and priming",
      "Wallpaper installation",
      "Cabinet painting",
      "Commercial painting",
    ],
    benefits: [
      "Professional painters",
      "Premium quality paints",
      "Clean and tidy work",
      "Free color consultation",
      "Warranty on all work",
    ],
  },
  carpentry: {
    title: "Carpentry Services",
    description: "Custom woodwork and furniture solutions",
    features: [
      "Custom furniture building",
      "Cabinet installation",
      "Door and window installation",
      "Deck and fence construction",
      "Furniture repair and refinishing",
      "Custom shelving",
      "Kitchen cabinet work",
      "Trim and molding installation",
    ],
    benefits: [
      "Skilled carpenters",
      "Quality materials",
      "Custom designs",
      "Attention to detail",
      "Affordable pricing",
    ],
  },
  "general-maintenance": {
    title: "General Maintenance",
    description: "Complete home and office maintenance solutions",
    features: [
      "Regular property maintenance",
      "Handyman services",
      "Appliance repairs",
      "Wall and ceiling repairs",
      "Preventive maintenance plans",
      "Door and lock repairs",
      "Tile and grout work",
      "General repairs",
    ],
    benefits: [
      "Multi-skilled technicians",
      "Flexible scheduling",
      "Maintenance contracts available",
      "Cost-effective solutions",
      "Reliable service",
    ],
  },
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services[params.slug as keyof typeof services]

  if (!service) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background py-20 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <Link
              href="/services"
              className="mb-8 inline-flex items-center gap-2 text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Services
            </Link>
            <div className="mx-auto max-w-4xl">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Professional Service</Badge>
              <h1 className="text-balance text-4xl font-bold tracking-tight lg:text-6xl">{service.title}</h1>
              <p className="mt-6 text-pretty text-xl leading-relaxed text-muted-foreground">{service.description}</p>
            </div>
          </div>
        </section>

        {/* Service Details */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid gap-12 lg:grid-cols-3">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <div className="mb-12">
                  <h2 className="mb-6 text-3xl font-bold">Our Services Include</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary" />
                        <span className="text-lg">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-muted/50 p-8">
                  <h2 className="mb-6 text-3xl font-bold">Why Choose Our {service.title}?</h2>
                  <ul className="space-y-4">
                    {service.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <CheckCircle className="h-4 w-4" />
                        </div>
                        <span className="text-lg">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sidebar CTA */}
              <div>
                <Card className="sticky top-24 border-primary/20 shadow-lg">
                  <CardContent className="p-8">
                    <h3 className="mb-4 text-2xl font-bold">Request This Service</h3>
                    <p className="mb-6 text-muted-foreground">
                      Get a free quote for {service.title.toLowerCase()}. Our team will respond within 24 hours.
                    </p>
                    <div className="space-y-4">
                      <Link href="/contact" className="block">
                        <Button size="lg" className="w-full">
                          Get Free Quote
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </Link>
                      <Link href="tel:+971501234567" className="block">
                        <Button size="lg" variant="outline" className="w-full bg-transparent">
                          <Phone className="mr-2 h-5 w-5" />
                          Call Now
                        </Button>
                      </Link>
                    </div>
                    <div className="mt-6 space-y-3 border-t pt-6">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Response Time:</span>
                        <span className="font-semibold">Within 2 hours</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Emergency Service:</span>
                        <span className="font-semibold">24/7 Available</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Warranty:</span>
                        <span className="font-semibold">Guaranteed</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-20 text-primary-foreground">
          <div className="container mx-auto px-4 text-center lg:px-6">
            <h2 className="mb-6 text-4xl font-bold">Need {service.title}?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-primary-foreground/90">
              Contact MaxFix today and let our experts handle all your maintenance needs professionally and efficiently.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary">
                  Request Service
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="tel:+971501234567">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  +971 50 123 4567
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export function generateStaticParams() {
  return [
    { slug: "plumbing" },
    { slug: "electrical" },
    { slug: "ac-repair" },
    { slug: "painting" },
    { slug: "carpentry" },
    { slug: "general-maintenance" },
  ]
}
