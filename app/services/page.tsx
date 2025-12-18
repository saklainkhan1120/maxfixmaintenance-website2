import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Wrench,
  Droplet,
  Zap,
  Wind,
  Paintbrush,
  Hammer,
  Home,
  Building,
  CheckCircle,
  ArrowRight,
  Phone,
  Shield,
  Clock,
  Award,
  Star,
} from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: Droplet,
      title: "Plumbing Services",
      description: "Complete plumbing solutions for residential and commercial properties",
      slug: "plumbing",
      features: [
        "Leak detection and repair",
        "Pipe installation and replacement",
        "Drain cleaning and unclogging",
        "Water heater services",
        "Bathroom and kitchen plumbing",
      ],
    },
    {
      icon: Zap,
      title: "Electrical Services",
      description: "Safe and reliable electrical work by certified electricians",
      slug: "electrical",
      features: [
        "Electrical installations",
        "Wiring and rewiring",
        "Light fixture installation",
        "Circuit breaker repairs",
        "Electrical safety inspections",
      ],
    },
    {
      icon: Wind,
      title: "AC Repair & Maintenance",
      description: "Keep your space comfortable with our cooling solutions",
      slug: "ac-repair",
      features: [
        "AC installation and replacement",
        "Regular maintenance services",
        "Emergency AC repairs",
        "Duct cleaning and sealing",
        "Energy efficiency optimization",
      ],
    },
    {
      icon: Paintbrush,
      title: "Painting Services",
      description: "Professional interior and exterior painting",
      slug: "painting",
      features: [
        "Interior wall painting",
        "Exterior facade painting",
        "Texture and decorative finishes",
        "Color consultation",
        "Surface preparation and priming",
      ],
    },
    {
      icon: Hammer,
      title: "Carpentry Services",
      description: "Custom woodwork and furniture solutions",
      slug: "carpentry",
      features: [
        "Custom furniture building",
        "Cabinet installation",
        "Door and window installation",
        "Deck and fence construction",
        "Furniture repair and refinishing",
      ],
    },
    {
      icon: Wrench,
      title: "General Maintenance",
      description: "Complete home and office maintenance solutions",
      slug: "general-maintenance",
      features: [
        "Regular property maintenance",
        "Handyman services",
        "Appliance repairs",
        "Wall and ceiling repairs",
        "Preventive maintenance plans",
      ],
    },
    {
      icon: Home,
      title: "Residential Services",
      description: "Comprehensive home maintenance packages",
      slug: "residential",
      features: [
        "Annual maintenance contracts",
        "Emergency home repairs",
        "Villa maintenance",
        "Apartment maintenance",
        "Garden and outdoor work",
      ],
    },
    {
      icon: Building,
      title: "Commercial Services",
      description: "Professional maintenance for businesses",
      slug: "commercial",
      features: [
        "Office maintenance",
        "Retail space upkeep",
        "Restaurant maintenance",
        "Building facility management",
        "Scheduled maintenance programs",
      ],
    },
  ]

  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-[500px] lg:min-h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/professional-maintenance-team-working-together-dub.jpg"
              alt="Professional maintenance services"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
          </div>

          <div className="container relative z-10 mx-auto px-4 lg:px-6 py-20 lg:py-28">
            <div className="max-w-3xl">
              <Badge className="mb-6 bg-primary text-primary-foreground hover:bg-primary/90 text-base px-4 py-2">
                Our Services
              </Badge>
              <h1 className="text-balance text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
                Complete Maintenance Solutions for Your Property
              </h1>
              <p className="text-pretty text-xl lg:text-2xl leading-relaxed text-white/90 mb-8">
                From minor repairs to major renovations, we provide expert services for all your home and business
                maintenance needs across Dubai and UAE.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90">
                    Get Free Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="tel:+971501234567">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 px-8 text-lg border-2 border-white text-white hover:bg-white hover:text-foreground bg-transparent"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28 bg-muted/30">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Why Choose MaxFix</Badge>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">Expert Service You Can Trust</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We combine years of experience with modern techniques to deliver exceptional results
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "24/7 Emergency", desc: "Available round the clock for urgent repairs", icon: Clock },
                { title: "Licensed Experts", desc: "Certified and experienced professionals", icon: Shield },
                { title: "Quality Guaranteed", desc: "100% satisfaction on every job", icon: Award },
                { title: "5-Star Rated", desc: "Top-rated service across Dubai", icon: Star },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <Card
                    key={idx}
                    className="text-center border-2 hover:border-primary/50 hover:shadow-xl transition-all"
                  >
                    <CardContent className="pt-10 pb-8">
                      <div className="mx-auto mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
                        <Icon className="h-10 w-10" />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">Our Professional Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive maintenance solutions tailored to your specific needs
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <Card
                    key={index}
                    className="group transition-all hover:shadow-2xl hover:-translate-y-1 border-2 hover:border-primary/30 overflow-hidden"
                  >
                    <CardContent className="p-8 lg:p-10">
                      <div className="flex items-start gap-6 mb-6">
                        <div className="flex-shrink-0 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg group-hover:scale-110 transition-transform">
                          <Icon className="h-10 w-10" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl lg:text-3xl font-bold mb-3">{service.title}</h3>
                          <p className="text-lg leading-relaxed text-muted-foreground">{service.description}</p>
                        </div>
                      </div>

                      <ul className="space-y-3 mb-8">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                            <span className="text-base leading-relaxed">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Link href={`/services/${service.slug}`}>
                        <Button className="w-full h-12 text-base group-hover:bg-primary group-hover:text-primary-foreground">
                          Request This Service
                          <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-24 lg:py-32 text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight lg:text-5xl">
                Can't Find What You're Looking For?
              </h2>
              <p className="mb-10 text-pretty text-xl leading-relaxed text-primary-foreground/90">
                We offer a wide range of maintenance services. Contact us to discuss your specific needs and we'll
                provide a customized solution tailored to your requirements.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Link href="/contact">
                  <Button size="lg" variant="secondary" className="h-14 px-8 text-lg">
                    Contact Us Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="tel:+971501234567">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 px-8 text-lg bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  >
                    <Phone className="mr-2 h-5 w-5" />
                    Call: +971 50 123 4567
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
