import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Calendar, Clock, User, ArrowLeft, ArrowRight } from "lucide-react"

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const blogPosts = {
    "home-maintenance-tips": {
      title: "10 Essential Home Maintenance Tips for Dubai Residents",
      image: "/home-maintenance-checklist-items-tools-organized.jpg",
      category: "Home Care",
      date: "Dec 15, 2024",
      readTime: "5 min read",
      author: "MaxFix Team",
      content: `
        <p>Maintaining your home in Dubai's climate requires special attention and regular care. Here are 10 essential tips that every homeowner should follow to keep their property in excellent condition.</p>

        <h2>1. Regular AC Maintenance</h2>
        <p>In Dubai's extreme heat, your air conditioning system is crucial. Schedule professional maintenance every 3-4 months, clean or replace filters monthly, and check for unusual noises or reduced cooling efficiency.</p>

        <h2>2. Check for Water Leaks</h2>
        <p>Inspect pipes, faucets, and toilets regularly for leaks. Even small drips can waste significant water and increase bills. Look for water stains on walls and ceilings as early warning signs.</p>

        <h2>3. Electrical System Inspection</h2>
        <p>Have a licensed electrician inspect your electrical system annually. Check for flickering lights, warm outlets, or circuit breakers that trip frequently.</p>

        <h2>4. Exterior Paint Protection</h2>
        <p>Dubai's sun and sand can damage exterior paint. Inspect annually and touch up as needed. Consider repainting every 3-5 years to maintain protection and appearance.</p>

        <h2>5. Plumbing Maintenance</h2>
        <p>Clean drains regularly, check water pressure, inspect exposed pipes for corrosion, and know where your main water shut-off valve is located.</p>

        <h2>6. Window and Door Seals</h2>
        <p>Check seals around windows and doors to prevent cool air from escaping. Replace weatherstripping as needed to improve energy efficiency.</p>

        <h2>7. Roof Inspection</h2>
        <p>Inspect your roof twice yearly for damage, especially after sandstorms. Look for loose or damaged tiles and clear any debris from gutters.</p>

        <h2>8. Pest Control</h2>
        <p>Regular pest control is essential in Dubai. Schedule quarterly treatments and seal any cracks or gaps where pests might enter.</p>

        <h2>9. Appliance Maintenance</h2>
        <p>Clean refrigerator coils, check washing machine hoses, descale water heaters, and maintain dishwasher filters according to manufacturer guidelines.</p>

        <h2>10. Create a Maintenance Schedule</h2>
        <p>Document all maintenance activities and create a schedule for regular tasks. This helps catch problems early and maintains your property's value.</p>

        <p>Following these maintenance tips will help protect your investment and ensure your home remains comfortable year-round. For professional assistance with any of these tasks, contact MaxFix today!</p>
      `,
    },
    "ac-system-guide": {
      title: "How to Choose the Right AC System for Your Property",
      image: "/modern-ac-unit-installation-wall-mounted-sleek.jpg",
      category: "HVAC",
      date: "Dec 12, 2024",
      readTime: "7 min read",
      author: "MaxFix Team",
      content: `
        <p>Selecting the right air conditioning system for your property in Dubai is crucial for comfort and energy efficiency. This comprehensive guide will help you make an informed decision.</p>

        <h2>Understanding Different AC Types</h2>
        <p>Dubai properties commonly use split systems, central air conditioning, or VRF systems. Each has advantages depending on your space and needs.</p>

        <h2>Split AC Systems</h2>
        <p>Ideal for individual rooms or small apartments. They're cost-effective, easy to install, and allow zone-based cooling. Perfect for apartments and small villas.</p>

        <h2>Central AC Systems</h2>
        <p>Best for larger villas and commercial properties. Provides uniform cooling throughout the property and is more aesthetically pleasing with hidden ductwork.</p>

        <h2>VRF Systems</h2>
        <p>Variable Refrigerant Flow systems are perfect for larger commercial buildings. They offer excellent energy efficiency and precise temperature control for different zones.</p>

        <h2>Sizing Your AC System</h2>
        <p>Proper sizing is critical. Too small and it won't cool effectively; too large and it will cycle inefficiently. Consider room size, ceiling height, insulation, and sun exposure.</p>

        <h2>Energy Efficiency Ratings</h2>
        <p>Look for high SEER (Seasonal Energy Efficiency Ratio) ratings. In Dubai, aim for SEER 16 or higher to balance performance with energy costs.</p>

        <h2>Inverter vs Non-Inverter</h2>
        <p>Inverter ACs adjust compressor speed for better efficiency and consistent temperatures. While more expensive initially, they save significantly on electricity bills.</p>

        <h2>Brand Selection</h2>
        <p>Choose reputable brands with strong service networks in UAE. Consider warranty terms, spare parts availability, and after-sales support.</p>

        <h2>Installation Considerations</h2>
        <p>Professional installation is essential. Poor installation can reduce efficiency by up to 30% and void warranties. Always use licensed contractors.</p>

        <h2>Maintenance Requirements</h2>
        <p>Different systems have varying maintenance needs. Factor in ongoing costs for filters, cleaning, and professional servicing when making your choice.</p>

        <p>Contact MaxFix for expert advice on choosing and installing the perfect AC system for your property. Our experienced team will assess your needs and recommend the optimal solution.</p>
      `,
    },
    "plumbing-problems-prevention": {
      title: "Common Plumbing Problems and How to Prevent Them",
      image: "/modern-kitchen-plumbing-installed-shiny-fixtures-n.jpg",
      category: "Plumbing",
      date: "Dec 10, 2024",
      readTime: "6 min read",
      author: "MaxFix Team",
      content: `
        <p>Plumbing issues can cause significant inconvenience and costly damage. Learn about common problems and how to prevent them in your Dubai property.</p>

        <h2>1. Dripping Faucets</h2>
        <p>A dripping faucet wastes water and increases bills. Usually caused by worn washers or O-rings. Prevention: Replace these components every 2-3 years and don't over-tighten faucets.</p>

        <h2>2. Clogged Drains</h2>
        <p>Hair, soap, food particles, and grease are common culprits. Prevention: Use drain screens, avoid pouring grease down drains, and run hot water after each use.</p>

        <h2>3. Running Toilets</h2>
        <p>Can waste up to 200 gallons of water daily. Usually caused by faulty flapper valves. Prevention: Inspect and replace flapper valves annually.</p>

        <h2>4. Low Water Pressure</h2>
        <p>Often caused by mineral buildup in pipes or aerators. Prevention: Clean aerators regularly and consider a water softener if you have hard water.</p>

        <h2>5. Water Heater Issues</h2>
        <p>Sediment buildup reduces efficiency and lifespan. Prevention: Flush your water heater annually and set temperature to 120°F (49°C).</p>

        <h2>6. Pipe Leaks</h2>
        <p>Can cause water damage and mold growth. Prevention: Insulate pipes, avoid excessive water pressure, and inspect regularly for corrosion.</p>

        <h2>7. Sewer Line Backups</h2>
        <p>Serious and expensive to fix. Prevention: Avoid flushing inappropriate items, schedule regular inspections, and consider root barrier treatment if you have trees nearby.</p>

        <h2>8. Garbage Disposal Problems</h2>
        <p>Jams and clogs are common. Prevention: Run cold water while using, avoid fibrous foods, and clean regularly with ice cubes and citrus peels.</p>

        <h2>Emergency Preparedness</h2>
        <p>Know where your main water shut-off valve is located. Keep a plumbing emergency kit with basic tools and have MaxFix's 24/7 emergency number saved.</p>

        <h2>When to Call a Professional</h2>
        <p>Some issues require professional expertise. Don't hesitate to call MaxFix for persistent problems, major leaks, or installations requiring permits.</p>

        <p>Regular maintenance and quick attention to small problems prevent major plumbing disasters. Contact MaxFix for professional plumbing services and preventive maintenance plans.</p>
      `,
    },
  }

  const post = blogPosts[params.slug as keyof typeof blogPosts] || blogPosts["home-maintenance-tips"]

  return (
    <>
      <Header />
      <main>
        <article>
          <section className="relative min-h-[400px] lg:min-h-[500px] flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img src={post.image || "/placeholder.svg"} alt={post.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
            </div>

            <div className="container relative z-10 mx-auto px-4 lg:px-6 py-20">
              <div className="max-w-4xl mx-auto">
                <Link href="/blog">
                  <Button variant="ghost" className="mb-6 text-white hover:text-white hover:bg-white/20">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Blog
                  </Button>
                </Link>
                <Badge className="mb-6 bg-primary text-primary-foreground text-base px-4 py-2">{post.category}</Badge>
                <h1 className="text-balance text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
                  {post.title}
                </h1>
                <div className="flex flex-wrap items-center gap-6 text-white/90">
                  <div className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    {post.readTime}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 lg:py-24">
            <div className="container mx-auto px-4 lg:px-6">
              <div className="mx-auto max-w-4xl">
                <div
                  className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-6"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                <div className="mt-16 pt-12 border-t">
                  <Card className="bg-primary text-primary-foreground">
                    <CardContent className="p-8 lg:p-12">
                      <h3 className="text-2xl lg:text-3xl font-bold mb-4">Need Professional Help?</h3>
                      <p className="text-lg mb-6 text-primary-foreground/90">
                        Our expert team is ready to assist with all your maintenance needs. Contact MaxFix today for
                        reliable, professional service.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="/contact">
                          <Button size="lg" variant="secondary" className="h-12 px-8">
                            Get Free Quote
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </Button>
                        </Link>
                        <Link href="tel:+971501234567">
                          <Button
                            size="lg"
                            variant="outline"
                            className="h-12 px-8 bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                          >
                            Call: +971 50 123 4567
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
