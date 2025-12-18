import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight, User } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  const posts = [
    {
      title: "10 Essential Home Maintenance Tips for Dubai Residents",
      slug: "home-maintenance-tips",
      excerpt: "Learn the most important maintenance tasks to keep your home in perfect condition throughout the year.",
      image: "/home-maintenance-checklist-items-tools-organized.jpg",
      category: "Home Care",
      date: "Dec 15, 2024",
      readTime: "5 min read",
      author: "MaxFix Team",
    },
    {
      title: "How to Choose the Right AC System for Your Property",
      slug: "ac-system-guide",
      excerpt: "A comprehensive guide to selecting the perfect air conditioning system for your space and climate.",
      image: "/modern-ac-unit-installation-wall-mounted-sleek.jpg",
      category: "HVAC",
      date: "Dec 12, 2024",
      readTime: "7 min read",
      author: "MaxFix Team",
    },
    {
      title: "Common Plumbing Problems and How to Prevent Them",
      slug: "plumbing-problems-prevention",
      excerpt: "Discover the most frequent plumbing issues homeowners face and practical tips to avoid them.",
      image: "/modern-kitchen-plumbing-installed-shiny-fixtures-n.jpg",
      category: "Plumbing",
      date: "Dec 10, 2024",
      readTime: "6 min read",
      author: "MaxFix Team",
    },
    {
      title: "Energy-Efficient Lighting Solutions for Your Home",
      slug: "energy-efficient-lighting",
      excerpt:
        "Explore modern lighting options that can reduce your energy bills while improving your home aesthetics.",
      image: "/modern-office-electrical-system-led-lights-smart-l.jpg",
      category: "Electrical",
      date: "Dec 8, 2024",
      readTime: "4 min read",
      author: "MaxFix Team",
    },
    {
      title: "The Ultimate Guide to Exterior Painting in Dubai",
      slug: "exterior-painting-guide",
      excerpt: "Everything you need to know about painting your property exterior in Dubai's unique climate.",
      image: "/freshly-painted-modern-apartment-bright-walls-beau.jpg",
      category: "Painting",
      date: "Dec 5, 2024",
      readTime: "8 min read",
      author: "MaxFix Team",
    },
    {
      title: "Benefits of Regular Property Maintenance",
      slug: "benefits-property-maintenance",
      excerpt: "Why consistent maintenance is crucial for protecting your investment and avoiding costly repairs.",
      image: "/professional-maintenance-team-working-together-dub.jpg",
      category: "Maintenance",
      date: "Dec 3, 2024",
      readTime: "5 min read",
      author: "MaxFix Team",
    },
  ]

  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-[500px] lg:min-h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/home-maintenance-checklist-items-tools-organized.jpg"
              alt="Blog and Resources"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
          </div>

          <div className="container relative z-10 mx-auto px-4 lg:px-6 py-20 lg:py-28">
            <div className="max-w-3xl">
              <Badge className="mb-6 bg-primary text-primary-foreground hover:bg-primary/90 text-base px-4 py-2">
                Blog & Resources
              </Badge>
              <h1 className="text-balance text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
                Expert Advice & Insights
              </h1>
              <p className="text-pretty text-xl lg:text-2xl leading-relaxed text-white/90">
                Stay informed with our latest articles, maintenance tips, and industry insights to keep your property in
                top condition.
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <Link key={index} href={`/blog/${post.slug}`}>
                  <Card className="flex flex-col overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-2 border-2 h-full">
                    <div className="aspect-video overflow-hidden bg-muted">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform hover:scale-110 duration-500"
                      />
                    </div>
                    <CardHeader className="flex-1 pb-4">
                      <Badge className="mb-4 w-fit bg-primary/10 text-primary hover:bg-primary/20 text-sm px-3 py-1">
                        {post.category}
                      </Badge>
                      <h2 className="text-balance text-2xl font-bold leading-tight hover:text-primary transition-colors">
                        {post.title}
                      </h2>
                    </CardHeader>
                    <CardContent className="pb-4">
                      <p className="leading-relaxed text-muted-foreground text-base">{post.excerpt}</p>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4 border-t pt-6">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground w-full">
                        <div className="flex items-center gap-1.5">
                          <User className="h-4 w-4" />
                          {post.author}
                        </div>
                      </div>
                      <div className="flex items-center justify-between w-full text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-4 w-4" />
                          {post.date}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-4 w-4" />
                          {post.readTime}
                        </div>
                      </div>
                      <Button variant="default" className="w-full h-11 mt-2 group">
                        Read Full Article
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardFooter>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
