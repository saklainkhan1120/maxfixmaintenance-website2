import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export default function ProjectsPage() {
  const projects = [
    {
      title: "Villa Renovation - Arabian Ranches",
      category: "Complete Renovation",
      location: "Arabian Ranches, Dubai",
      duration: "6 weeks",
      before: "/old-villa-interior-before-renovation-outdated-deco.jpg",
      after: "/modern-renovated-villa-interior-luxury-contemporar.jpg",
    },
    {
      title: "Office Electrical Upgrade",
      category: "Electrical Services",
      location: "Business Bay, Dubai",
      duration: "2 weeks",
      before: "/old-office-electrical-system-outdated-wiring-expos.jpg",
      after: "/modern-office-electrical-system-led-lights-smart-l.jpg",
    },
    {
      title: "Commercial AC Installation",
      category: "HVAC",
      location: "Dubai Marina",
      duration: "3 weeks",
      before: "/office-without-ac-system-hot-uncomfortable-workspa.jpg",
      after: "/modern-office-ac-system-installed-ceiling-units-co.jpg",
    },
    {
      title: "Apartment Painting",
      category: "Painting Services",
      location: "Downtown Dubai",
      duration: "1 week",
      before: "/old-painted-apartment-walls-peeling-paint-damaged.jpg",
      after: "/freshly-painted-modern-apartment-bright-walls-beau.jpg",
    },
    {
      title: "Kitchen Plumbing Remodel",
      category: "Plumbing Services",
      location: "Jumeirah, Dubai",
      duration: "2 weeks",
      before: "/old-kitchen-plumbing-rusty-pipes-leaking-faucets.jpg",
      after: "/modern-kitchen-plumbing-installed-shiny-fixtures-n.jpg",
    },
    {
      title: "Custom Carpentry Work",
      category: "Carpentry",
      location: "Palm Jumeirah",
      duration: "4 weeks",
      before: "/empty-room-before-custom-furniture-bare-walls.jpg",
      after: "/placeholder.svg?height=600&width=800",
    },
  ]

  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-[500px] lg:min-h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/modern-renovated-villa-interior-luxury-contemporar.jpg"
              alt="Our Projects"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
          </div>

          <div className="container relative z-10 mx-auto px-4 lg:px-6 py-20 lg:py-28">
            <div className="max-w-3xl">
              <Badge className="mb-6 bg-primary text-primary-foreground hover:bg-primary/90 text-base px-4 py-2">
                Our Work
              </Badge>
              <h1 className="text-balance text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
                Recent Projects & Success Stories
              </h1>
              <p className="text-pretty text-xl lg:text-2xl leading-relaxed text-white/90">
                See the quality of our work through our completed projects. Each transformation showcases our commitment
                to excellence and attention to detail.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Gallery */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="space-y-20">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-3xl border-2 bg-card shadow-2xl hover:shadow-3xl transition-shadow"
                >
                  <div className="p-8 lg:p-16">
                    <div className="mb-10">
                      <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 text-base px-4 py-2">
                        {project.category}
                      </Badge>
                      <h2 className="text-3xl lg:text-5xl font-bold mb-6">{project.title}</h2>
                      <div className="flex flex-wrap gap-6 text-muted-foreground">
                        <div>
                          <span className="font-semibold text-foreground">Location:</span> {project.location}
                        </div>
                        <div>
                          <span className="font-semibold text-foreground">Duration:</span> {project.duration}
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                      <div>
                        <div className="mb-6 flex items-center justify-between">
                          <span className="text-lg font-bold uppercase tracking-wider text-muted-foreground">
                            Before
                          </span>
                        </div>
                        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-lg">
                          <img
                            src={project.before || "/placeholder.svg"}
                            alt={`${project.title} - Before`}
                            className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="mb-6 flex items-center justify-between">
                          <span className="text-lg font-bold uppercase tracking-wider text-primary">After</span>
                          <Badge className="bg-primary text-primary-foreground">Completed</Badge>
                        </div>
                        <div className="aspect-[4/3] overflow-hidden rounded-2xl border-4 border-primary/30 bg-muted shadow-2xl">
                          <img
                            src={project.after || "/placeholder.svg"}
                            alt={`${project.title} - After`}
                            className="h-full w-full object-cover transition-transform hover:scale-105 duration-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-24 lg:py-32 text-primary-foreground">
          <div className="container mx-auto px-4 text-center lg:px-6">
            <h2 className="mb-6 text-4xl lg:text-6xl font-bold">Ready to Transform Your Space?</h2>
            <p className="mx-auto mb-12 max-w-3xl text-xl lg:text-2xl leading-relaxed text-primary-foreground/90">
              Let us help you achieve the results you deserve. Contact us today for a free consultation and see how we
              can transform your property.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="h-14 px-8 text-lg">
                  Get Free Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="tel:+971501234567">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 border-2 border-primary-foreground bg-transparent px-8 text-lg text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Call: +971 50 123 4567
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
