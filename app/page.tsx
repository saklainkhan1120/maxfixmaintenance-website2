import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Wrench,
  Droplet,
  Zap,
  Wind,
  Paintbrush,
  Hammer,
  Shield,
  Clock,
  Award,
  Users,
  ArrowRight,
  Star,
  Phone,
  MapPin,
  CheckCircle2,
  ThumbsUp,
} from "lucide-react"

export default function HomePage() {
  const services = [
    {
      icon: Droplet,
      title: "Plumbing Services",
      description: "Expert solutions for all your plumbing needs",
      slug: "plumbing",
    },
    {
      icon: Zap,
      title: "Electrical Services",
      description: "Safe and reliable electrical work",
      slug: "electrical",
    },
    {
      icon: Wind,
      title: "AC Repair & Maintenance",
      description: "Keep your space cool and comfortable",
      slug: "ac-repair",
    },
    {
      icon: Paintbrush,
      title: "Painting Services",
      description: "Professional painting for homes and offices",
      slug: "painting",
    },
    {
      icon: Hammer,
      title: "Carpentry",
      description: "Custom woodwork and furniture repair",
      slug: "carpentry",
    },
    {
      icon: Wrench,
      title: "General Maintenance",
      description: "Complete home and office maintenance",
      slug: "general-maintenance",
    },
  ]

  const features = [
    {
      icon: Shield,
      title: "Licensed & Insured",
      description: "Fully certified professionals",
    },
    {
      icon: Clock,
      title: "24/7 Emergency Service",
      description: "Available when you need us most",
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "Satisfaction with every job",
    },
    {
      icon: Users,
      title: "Expert Technicians",
      description: "Highly skilled and experienced",
    },
  ]

  const testimonials = [
    {
      name: "Ahmed Al-Mansouri",
      location: "Arabian Ranches",
      rating: 5,
      comment:
        "Excellent service! The team was professional and completed the plumbing work on time. Highly recommended!",
    },
    {
      name: "Sarah Johnson",
      location: "Dubai Marina",
      rating: 5,
      comment: "Very satisfied with their AC maintenance service. Quick response and fair pricing. Will use again!",
    },
    {
      name: "Mohammed Hassan",
      location: "Downtown Dubai",
      rating: 5,
      comment: "Best maintenance company in Dubai. They fixed our electrical issues professionally and efficiently.",
    },
  ]

  const serviceAreas = [
    "Dubai Marina",
    "Downtown Dubai",
    "Arabian Ranches",
    "Jumeirah",
    "Business Bay",
    "Palm Jumeirah",
    "Dubai Hills",
    "JBR",
    "DIFC",
    "Dubai Silicon Oasis",
    "Al Barsha",
    "Motor City",
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero Section - Full Width with Background */}
        <section className="relative overflow-hidden bg-accent">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img
              src="/professional-maintenance-technician-working-on-hom.jpg"
              alt="Professional maintenance service"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70" />
          </div>

          <div className="relative">
            <div className="container mx-auto px-4 py-24 lg:px-6 lg:py-40">
              <div className="grid items-center gap-12 lg:grid-cols-2">
                <div className="space-y-8">
                  <Badge className="w-fit border-primary bg-primary/20 text-primary">
                    Professional Maintenance Services in Dubai
                  </Badge>
                  <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight text-foreground lg:text-7xl">
                    Max Care, <br />
                    <span className="text-primary">Maximum Value</span>
                  </h1>
                  <p className="text-pretty text-xl leading-relaxed text-foreground/80 lg:text-2xl">
                    Expert maintenance and repair services for your home and business. Quality workmanship, reliable
                    service, and affordable prices across Dubai.
                  </p>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <Link href="/contact">
                      <Button size="lg" className="h-14 px-8 text-lg">
                        Request Service Now
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                    <Link href="tel:+971501234567">
                      <Button
                        size="lg"
                        variant="outline"
                        className="h-14 border-2 px-8 text-lg bg-background/80 backdrop-blur-sm"
                      >
                        <Phone className="mr-2 h-5 w-5" />
                        Call: +971 50 123 4567
                      </Button>
                    </Link>
                  </div>

                  {/* Trust Indicators */}
                  <div className="flex flex-wrap items-center gap-8 border-t border-border/40 pt-8">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className="h-10 w-10 rounded-full border-2 border-background bg-muted ring-2 ring-background"
                          />
                        ))}
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                          ))}
                        </div>
                        <p className="text-sm font-medium text-foreground/70">500+ Happy Customers</p>
                      </div>
                    </div>
                    <div className="h-12 w-px bg-border/40" />
                    <div>
                      <p className="text-2xl font-bold text-primary">24/7</p>
                      <p className="text-sm font-medium text-foreground/70">Emergency Service</p>
                    </div>
                    <div className="h-12 w-px bg-border/40" />
                    <div>
                      <p className="text-2xl font-bold text-primary">1000+</p>
                      <p className="text-sm font-medium text-foreground/70">Projects Done</p>
                    </div>
                  </div>
                </div>
                <div className="hidden lg:block" />
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mb-16 text-center">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Our Services</Badge>
              <h2 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl">
                Complete Maintenance Solutions
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
                From minor repairs to major renovations, we handle it all with expertise and care
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <Link key={index} href={`/services/${service.slug}`}>
                    <Card className="group h-full transition-all hover:shadow-xl hover:border-primary/50 hover:-translate-y-1">
                      <CardContent className="p-8">
                        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                          <Icon className="h-8 w-8" />
                        </div>
                        <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
                        <p className="mb-4 leading-relaxed text-muted-foreground">{service.description}</p>
                        <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                          <span>Learn More</span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>

            <div className="mt-12 text-center">
              <Link href="/services">
                <Button size="lg" variant="outline" className="h-12 px-8 bg-transparent">
                  View All Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="bg-muted/50 py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mb-16 text-center">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Why Choose MaxFix</Badge>
              <h2 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl">
                Your Trusted Maintenance Partner
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
                We deliver excellence in every project with our commitment to quality and customer satisfaction
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div key={index} className="text-center">
                    <div className="mx-auto mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
                      <Icon className="h-10 w-10" />
                    </div>
                    <h3 className="mb-3 text-xl font-bold">{feature.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
                  </div>
                )
              })}
            </div>

            <div className="mt-20 overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground shadow-2xl lg:p-16">
              <div className="grid items-center gap-8 lg:grid-cols-2">
                <div>
                  <h3 className="mb-4 text-balance text-3xl font-bold lg:text-4xl">
                    Ready to Get Started with MaxFix?
                  </h3>
                  <p className="text-lg leading-relaxed text-primary-foreground/90 lg:text-xl">
                    Contact us today for a free consultation and quote. Our expert team is ready to help with all your
                    maintenance needs across Dubai.
                  </p>
                </div>
                <div className="flex flex-col gap-4 lg:items-end">
                  <Link href="/contact" className="w-full lg:w-auto">
                    <Button size="lg" variant="secondary" className="h-14 w-full px-8 text-lg lg:w-auto">
                      Request a Free Quote
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="tel:+971501234567" className="w-full lg:w-auto">
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-14 w-full border-2 border-primary-foreground bg-transparent px-8 text-lg text-primary-foreground hover:bg-primary-foreground hover:text-primary lg:w-auto"
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      Call: +971 50 123 4567
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mb-16 text-center">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Simple Process</Badge>
              <h2 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl">How It Works</h2>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
                Getting your maintenance done is easy with MaxFix
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "01",
                  title: "Contact Us",
                  description: "Call, WhatsApp, or fill out our contact form with your maintenance needs",
                },
                {
                  step: "02",
                  title: "Get a Quote",
                  description: "Receive a free, transparent quote with no hidden charges",
                },
                {
                  step: "03",
                  title: "Schedule Service",
                  description: "Choose a convenient time for our expert technicians to visit",
                },
                {
                  step: "04",
                  title: "Quality Work",
                  description: "Sit back while we complete the job to your satisfaction",
                },
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="mb-6">
                    <span className="text-7xl font-bold text-primary/20">{item.step}</span>
                  </div>
                  <h3 className="mb-3 text-2xl font-bold">{item.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{item.description}</p>
                  {idx < 3 && (
                    <ArrowRight className="hidden lg:block absolute -right-4 top-12 h-8 w-8 text-primary/30" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted/50 py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mb-16 text-center">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Testimonials</Badge>
              <h2 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl">What Our Customers Say</h2>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
                Real feedback from real customers across Dubai
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {testimonials.map((testimonial, idx) => (
                <Card key={idx} className="border-2 hover:border-primary/50 transition-colors">
                  <CardContent className="p-8">
                    <div className="mb-4 flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="mb-6 leading-relaxed text-muted-foreground italic">"{testimonial.comment}"</p>
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <ThumbsUp className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-bold">{testimonial.name}</div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {testimonial.location}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mb-16 text-center">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Service Coverage</Badge>
              <h2 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl">Areas We Serve in Dubai</h2>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground lg:text-xl">
                Professional maintenance services available across Dubai
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {serviceAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 rounded-xl border-2 bg-card p-4 hover:border-primary/50 hover:shadow-lg transition-all"
                >
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-primary" />
                  <span className="font-semibold">{area}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-lg text-muted-foreground mb-6">
                Don't see your area? Contact us anyway - we may still be able to help!
              </p>
              <Link href="/contact">
                <Button size="lg" className="h-12 px-8">
                  Check Availability
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-primary py-24 lg:py-32 text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="mb-3 text-5xl font-bold lg:text-6xl">500+</div>
                <div className="text-lg font-medium text-primary-foreground/90">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="mb-3 text-5xl font-bold lg:text-6xl">1000+</div>
                <div className="text-lg font-medium text-primary-foreground/90">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="mb-3 text-5xl font-bold lg:text-6xl">50+</div>
                <div className="text-lg font-medium text-primary-foreground/90">Expert Technicians</div>
              </div>
              <div className="text-center">
                <div className="mb-3 text-5xl font-bold lg:text-6xl">24/7</div>
                <div className="text-lg font-medium text-primary-foreground/90">Emergency Service</div>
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
