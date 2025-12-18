import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Award, Shield, Users, CheckCircle } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: "Quality First",
      description: "We never compromise on the quality of our work",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your satisfaction is our top priority",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Delivering outstanding results every time",
    },
    {
      icon: CheckCircle,
      title: "Reliability",
      description: "Dependable service you can count on",
    },
  ]

  const certifications = [
    "ISO 9001:2015 Certified",
    "Dubai Municipality Approved",
    "Licensed Contractors",
    "Insured & Bonded",
    "Health & Safety Compliant",
    "Environmental Standards Certified",
  ]

  const stats = [
    { number: "10,000+", label: "Happy Customers" },
    { number: "15+", label: "Years Experience" },
    { number: "50+", label: "Expert Technicians" },
    { number: "99%", label: "Satisfaction Rate" },
  ]

  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-[500px] lg:min-h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="/modern-office-building-dubai-skyline-cityscape-pro.jpg" alt="About MaxFix" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
          </div>

          <div className="container relative z-10 mx-auto px-4 lg:px-6 py-20 lg:py-28">
            <div className="max-w-3xl">
              <Badge className="mb-6 bg-primary text-primary-foreground hover:bg-primary/90 text-base px-4 py-2">
                About MaxFix
              </Badge>
              <h1 className="text-balance text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
                Your Trusted Maintenance Partner in Dubai
              </h1>
              <p className="text-pretty text-xl lg:text-2xl leading-relaxed text-white/90">
                With years of experience and a commitment to excellence, we provide top-quality maintenance services
                that homeowners and businesses can rely on across Dubai and UAE.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-5xl lg:text-6xl font-bold mb-3">{stat.number}</div>
                  <div className="text-lg lg:text-xl text-primary-foreground/90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
              <div>
                <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Our Journey</Badge>
                <h2 className="mb-8 text-4xl lg:text-5xl font-bold tracking-tight">Our Story</h2>
                <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                  <p>
                    MaxFix was founded with a simple mission: to provide exceptional maintenance services that exceed
                    customer expectations. What started as a small team of dedicated professionals has grown into one of
                    Dubai's most trusted maintenance companies.
                  </p>
                  <p>
                    Our commitment to quality, reliability, and customer satisfaction has been the cornerstone of our
                    success. We believe in doing every job right the first time, treating every property as if it were
                    our own.
                  </p>
                  <p>
                    Today, we serve thousands of satisfied customers across Dubai, handling everything from routine
                    maintenance to complex repairs with the same level of care and expertise.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square overflow-hidden rounded-3xl bg-muted shadow-2xl border-4 border-primary/10">
                  <img
                    src="/professional-maintenance-team-working-together-dub.jpg"
                    alt="MaxFix team at work"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 h-48 w-48 rounded-3xl bg-primary/20 -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-muted/50 py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <Card className="border-2 border-primary/20 shadow-2xl hover:shadow-3xl transition-shadow">
                <CardContent className="p-10 lg:p-14">
                  <div className="mb-8 inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-xl">
                    <Target className="h-12 w-12" />
                  </div>
                  <h2 className="mb-6 text-3xl lg:text-4xl font-bold">Our Mission</h2>
                  <p className="text-lg lg:text-xl leading-relaxed text-muted-foreground">
                    To deliver exceptional maintenance services that enhance the quality of life for our customers by
                    providing reliable, efficient, and professional solutions with integrity and care.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-primary/20 shadow-2xl hover:shadow-3xl transition-shadow">
                <CardContent className="p-10 lg:p-14">
                  <div className="mb-8 inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-xl">
                    <Eye className="h-12 w-12" />
                  </div>
                  <h2 className="mb-6 text-3xl lg:text-4xl font-bold">Our Vision</h2>
                  <p className="text-lg lg:text-xl leading-relaxed text-muted-foreground">
                    To be the most trusted and preferred maintenance service provider in the UAE, recognized for our
                    commitment to excellence, innovation, and customer satisfaction.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mb-16 text-center">
              <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Our Values</Badge>
              <h2 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl mb-4">Our Core Values</h2>
              <p className="mx-auto max-w-2xl text-pretty text-xl text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <Card
                    key={index}
                    className="text-center border-2 hover:border-primary/50 hover:shadow-xl transition-all"
                  >
                    <CardContent className="p-8">
                      <div className="mx-auto mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Icon className="h-10 w-10" />
                      </div>
                      <h3 className="mb-3 text-2xl font-semibold">{value.title}</h3>
                      <p className="text-muted-foreground text-base">{value.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="bg-muted/50 py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mx-auto max-w-4xl">
              <div className="mb-16 text-center">
                <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Certified & Trusted</Badge>
                <h2 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl mb-4">Our Certifications</h2>
                <p className="mx-auto max-w-2xl text-pretty text-xl text-muted-foreground">
                  Fully licensed, insured, and certified to provide the highest quality service
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-xl border-2 bg-card p-6 shadow-md hover:shadow-lg transition-shadow"
                  >
                    <CheckCircle className="h-7 w-7 flex-shrink-0 text-primary" />
                    <span className="font-semibold text-base">{cert}</span>
                  </div>
                ))}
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
