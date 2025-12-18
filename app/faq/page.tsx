import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Phone } from "lucide-react"

export default function FAQPage() {
  const faqs = [
    {
      category: "General",
      questions: [
        {
          question: "What areas do you service?",
          answer:
            "We provide maintenance services across Dubai and surrounding emirates. Contact us to confirm if we service your specific location.",
        },
        {
          question: "Do you offer emergency services?",
          answer:
            "Yes, we offer 24/7 emergency services for urgent maintenance issues. Call us anytime and our team will respond promptly.",
        },
        {
          question: "How quickly can you respond to a service request?",
          answer:
            "For standard services, we typically schedule within 24-48 hours. Emergency services receive immediate response, usually within 1-2 hours.",
        },
        {
          question: "Are your technicians licensed and insured?",
          answer:
            "Absolutely. All our technicians are fully licensed, certified, and insured. We maintain the highest professional standards.",
        },
      ],
    },
    {
      category: "Pricing & Payment",
      questions: [
        {
          question: "How do you charge for services?",
          answer:
            "We provide transparent pricing with free quotes. Charges depend on the service type, complexity, and materials needed. Annual maintenance contracts offer better value.",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept cash, bank transfers, credit/debit cards, and cheques. Payment terms vary based on the service agreement.",
        },
        {
          question: "Do you offer maintenance contracts?",
          answer:
            "Yes, we offer annual maintenance contracts (AMC) that provide regular service, priority response, and discounted rates.",
        },
        {
          question: "Is there a minimum charge for service calls?",
          answer:
            "Yes, there is a minimum service call fee that covers the technician visit and initial assessment. This fee is waived for contract customers.",
        },
      ],
    },
    {
      category: "Services",
      questions: [
        {
          question: "What types of properties do you service?",
          answer:
            "We service all types of properties including villas, apartments, offices, retail spaces, restaurants, and commercial buildings.",
        },
        {
          question: "Do you provide parts and materials?",
          answer:
            "Yes, we supply all necessary parts and materials. We use high-quality products from reputable brands and include them in our quotes.",
        },
        {
          question: "Can you handle both residential and commercial projects?",
          answer:
            "Yes, we have specialized teams for both residential and commercial maintenance, equipped to handle projects of any size.",
        },
        {
          question: "What if I need a service not listed on your website?",
          answer:
            "Please contact us directly. We handle a wide range of maintenance services and can likely assist with your specific needs.",
        },
      ],
    },
    {
      category: "Quality & Warranty",
      questions: [
        {
          question: "Do you guarantee your work?",
          answer:
            "Yes, all our work comes with a quality guarantee. The warranty period varies by service type and is specified in your service agreement.",
        },
        {
          question: "What if I'm not satisfied with the service?",
          answer:
            "Customer satisfaction is our priority. If you're not satisfied, contact us immediately and we'll make it right at no additional cost.",
        },
        {
          question: "How do you ensure quality control?",
          answer:
            "We have strict quality control processes, regular training for technicians, and follow-up inspections to ensure work meets our high standards.",
        },
      ],
    },
  ]

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[500px] lg:min-h-[600px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/professional-maintenance-technician-working-on-hom.jpg"
              alt="FAQ - MaxFix"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
          </div>

          <div className="container relative z-10 mx-auto px-4 lg:px-6 py-20 lg:py-28">
            <div className="max-w-3xl">
              <Badge className="mb-6 bg-primary text-primary-foreground hover:bg-primary/90 text-base px-4 py-2">
                FAQ
              </Badge>
              <h1 className="text-balance text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-pretty text-xl lg:text-2xl leading-relaxed text-white/90">
                Find answers to common questions about our services, pricing, and policies. Can't find what you're
                looking for? Contact us directly.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mx-auto max-w-4xl space-y-16">
              {faqs.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                  <h2 className="mb-8 text-3xl font-bold lg:text-4xl">{section.category}</h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {section.questions.map((faq, faqIndex) => (
                      <AccordionItem
                        key={faqIndex}
                        value={`${sectionIndex}-${faqIndex}`}
                        className="rounded-xl border bg-card px-6 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <AccordionTrigger className="py-6 text-left text-lg font-semibold hover:no-underline hover:text-primary">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-muted/50 py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-6 text-balance text-4xl font-bold tracking-tight lg:text-5xl">Still Have Questions?</h2>
              <p className="mb-10 text-pretty text-xl lg:text-2xl leading-relaxed text-white/90">
                Our team is here to help. Contact us and we'll be happy to answer any questions you may have about our
                services.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Link href="/contact">
                  <Button size="lg" className="h-14 px-8 text-lg">
                    Contact Us
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="tel:+971501234567">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg bg-transparent">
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
