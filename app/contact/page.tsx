"use client"

import type React from "react"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-[500px] lg:min-h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/dubai-map-location-pin-marker-navigation.jpg"
              alt="Contact MaxFix"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
          </div>

          <div className="container relative z-10 mx-auto px-4 lg:px-6 py-20 lg:py-28">
            <div className="max-w-3xl">
              <Badge className="mb-6 bg-primary text-primary-foreground hover:bg-primary/90 text-base px-4 py-2">
                Get In Touch
              </Badge>
              <h1 className="text-balance text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
                Contact MaxFix
              </h1>
              <p className="text-pretty text-xl lg:text-2xl leading-relaxed text-white/90">
                Have a question or need our services? We're here to help. Reach out to us today and get expert
                maintenance solutions.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
              {/* Contact Form */}
              <div>
                <h2 className="mb-8 text-3xl lg:text-4xl font-bold">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-base font-semibold">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="h-12 text-base"
                      required
                    />
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-base font-semibold">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="h-12 text-base"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-base font-semibold">
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+971 50 123 4567"
                        className="h-12 text-base"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-base font-semibold">
                      Service Needed
                    </Label>
                    <Input
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      placeholder="e.g., Plumbing, Electrical, AC Repair"
                      className="h-12 text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-base font-semibold">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your maintenance needs..."
                      className="min-h-[160px] text-base"
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="h-14 w-full text-lg">
                    Send Message
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 className="mb-8 text-3xl lg:text-4xl font-bold">Contact Information</h2>
                  <div className="space-y-6">
                    <Card className="border-2 border-primary/20 shadow-md hover:shadow-lg transition-shadow">
                      <CardContent className="flex items-start gap-4 p-6">
                        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Phone className="h-7 w-7" />
                        </div>
                        <div>
                          <h3 className="mb-2 text-lg font-bold">Phone</h3>
                          <p className="text-lg font-semibold text-foreground">+971 50 123 4567</p>
                          <p className="text-sm text-muted-foreground">24/7 Emergency Line Available</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-primary/20 shadow-md hover:shadow-lg transition-shadow">
                      <CardContent className="flex items-start gap-4 p-6">
                        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Mail className="h-7 w-7" />
                        </div>
                        <div>
                          <h3 className="mb-2 text-lg font-bold">Email</h3>
                          <p className="text-lg font-semibold text-foreground">info@maxfix.ae</p>
                          <p className="text-sm text-muted-foreground">We'll respond within 24 hours</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-primary/20 shadow-md hover:shadow-lg transition-shadow">
                      <CardContent className="flex items-start gap-4 p-6">
                        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <MapPin className="h-7 w-7" />
                        </div>
                        <div>
                          <h3 className="mb-2 text-lg font-bold">Location</h3>
                          <p className="text-lg font-semibold text-foreground">Dubai, United Arab Emirates</p>
                          <p className="text-sm text-muted-foreground">Serving all of Dubai & UAE</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-2 border-primary/20 shadow-md hover:shadow-lg transition-shadow">
                      <CardContent className="flex items-start gap-4 p-6">
                        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Clock className="h-7 w-7" />
                        </div>
                        <div>
                          <h3 className="mb-2 text-lg font-bold">Business Hours</h3>
                          <p className="font-semibold text-foreground">Mon - Fri: 8:00 AM - 8:00 PM</p>
                          <p className="font-semibold text-foreground">Sat - Sun: 9:00 AM - 6:00 PM</p>
                          <p className="text-sm text-muted-foreground">Emergency service available 24/7</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="overflow-hidden rounded-2xl border-2 shadow-2xl">
                  <div className="aspect-video bg-muted">
                    <img
                      src="/dubai-map-location-pin-marker-navigation.jpg"
                      alt="MaxFix Location Map - Dubai"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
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
