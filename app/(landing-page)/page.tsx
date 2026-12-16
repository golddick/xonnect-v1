"use client"

import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { ArrowRight, X } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import WhyJoin from "./_component/WhyJoin"
import NewsLetterSection from "./_component/NewsLetter-section"
import HeroSection from "./_component/Hero-Section"
import FAQSection, { type FAQItem } from "./_component/FAQSection"



// ─── FAQ Data ─────────────────────────────────────────────────────────────────
const faqs: FAQItem[] = [
  {
    q: "What is Xonnect?",
    a: "Xonnect is a live streaming and on-demand content platform that connects creators and viewers worldwide. Unlike traditional platforms, Xonnect uses a pay-on-demand model viewers pay only for the specific streams or events they want to watch. Think of it as your front-row seat to the world's most exciting live events, masterclasses, concerts, gaming tournaments, and more.",
  },
  {
    q: "How does the pay-on-demand model work?",
    a: "It's simple: creators set a price for their stream or event, and viewers pay a one-time fee to access it. There are no mandatory monthly subscriptions. Once you pay, you get live access plus replay access for a set period. You only spend money on content you actually want nothing more.",
  },
  {
    q: "Is Xonnect free to join?",
    a: "Yes! Creating an account on Xonnect is completely free for both viewers and creators. Viewers can browse all content for free and only pay when they choose to unlock a specific stream. Creators can sign up, set up their profile, and start streaming without any upfront cost.",
  },
  {
    q: "How do creators get paid on Xonnect?",
    a: "Creators earn directly from their streams. When a viewer pays to watch your content, you receive vast majority of the revenue one of the highest creator payouts in the industry. Payouts are processed securely and can be withdrawn to your bank account or mobile money wallet. You can track all your earnings in real time through your creator dashboard.",
  },
  {
    q: "What kind of content can I find on Xonnect?",
    a: "Xonnect hosts a wide range of content including live music concerts, esports tournaments, tech conferences, fitness classes, cooking masterclasses, fashion shows, educational workshops, comedy shows, and community events. Whether you're a fan, a learner, or a professional, there's something for you.",
  },
  {
    q: "Can I watch on my TV, phone, or laptop?",
    a: "Absolutely. Xonnect is designed to work seamlessly across all your devices smart TVs, laptops, tablets, and smartphones. Your experience is optimized for each screen size so you never miss a moment, whether you're at home or on the go.",
  },
  {
    q: "How do I start streaming as a creator?",
    a: "Getting started is easy. Sign up for a free creator account, complete your profile, and you can go live in minutes. All you need is a device with a camera and a stable internet connection. For higher-quality productions, we recommend a dedicated webcam, microphone, and at least 5 Mbps upload speed. Our tutorials section walks you through everything step by step.",
  },
  {
    q: "Are my payments and personal data safe on Xonnect?",
    a: "Yes. Xonnect uses industry-standard encryption for all transactions and personal data. We never store your full card details, and all payments are processed through secure, certified payment gateways. You are always in control of your data and can request deletion at any time in accordance with our Privacy Policy.",
  },
]

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [showNewsletterPopup, setShowNewsletterPopup] = useState(false)
  const triggerButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const handleClosePopup = () => {
    try { window.localStorage.setItem('newsletterPopupDismissed', '1') } catch {}
    setShowNewsletterPopup(false)
    // Restore focus to the trigger button if it exists
    if (triggerButtonRef.current) {
      triggerButtonRef.current.focus()
    }
  }

  const handleSubscriptionSuccess = () => {
    // Persist dismissal on successful subscription
    try { window.localStorage.setItem('newsletterPopupDismissed', '1') } catch {}
    // Auto-close after a moment to let user see success message
    setTimeout(() => {
      setShowNewsletterPopup(false)
      if (triggerButtonRef.current) {
        triggerButtonRef.current.focus()
      }
    }, 2000)
  }

  useEffect(() => {
    const handleOffline = () => {
      toast.error("No network connection")
    }

    if (typeof window !== "undefined" && !window.navigator.onLine) {
      handleOffline()
    }

    window.addEventListener("offline", handleOffline)
    try {
      const dismissed = typeof window !== 'undefined' ? window.localStorage.getItem('newsletterPopupDismissed') : null
      if (!dismissed) setShowNewsletterPopup(true)
    } catch {
      setShowNewsletterPopup(true)
    }

    return () => {
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  return (
    <div className="min-h-screen w-full mx-auto bg-background text-foreground overflow-x-hidden">
      {/* 1.  Hero */}
      <HeroSection />
  
      {/* 2. Creator Feature */}
      <section className="relative z-10 w-full py-20 px-4 sm:px-6 md:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative mx-auto w-full max-w-[620px]"
            >
              <div className="relative aspect-square">
                <img
                  src="/creator.png"
                  alt="Creator recording content in a home studio"
                  className="absolute inset-0 z-10 h-full w-full rounded-2xl object-cover shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 right-0 z-20 h-[199px] w-[228px] rounded-[18px] bg-background sm:-right-2">
                <div className="absolute bottom-0 right-0 flex h-[183px] w-[213px] flex-col justify-between rounded-2xl bg-card p-6 text-card-foreground">
                  <div>
                    <p className="mb-1 text-sm text-muted-foreground">This month earnings:</p>
                    <p className="text-3xl font-bold">$4,234</p>
                  </div>
                  <p className="text-sm font-medium text-green-600">
                    ↑ 56% from last month
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Text side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <Badge variant="destructive">For Creators</Badge>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-tight">
                Your Content.<br />Your Price.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Xonnect puts you in the driver's seat. Set your own prices, go live instantly, and build a community that pays you directly.
              </p>
              <ul className="space-y-3">
                {[
                  "Real-time analytics & audience insights",
                  "Free & paid content you decide",
                  "Built-in community & fan engagement tools",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="w-5 h-5 rounded-full bg-red-600/15 flex items-center justify-center flex-shrink-0">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/auth/signup">
                <Button className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 gap-2 mt-2">
                  Start Creating <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Viewer Feature — reversed */}
      <section className="relative z-10 py-20 px-4 sm:px-6 md:px-8 bg-card">
        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6 order-2 lg:order-1"
            >
              <Badge variant="destructive">For Viewers</Badge>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground leading-tight">
                Watch What<br />You Love.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                No subscription traps. Browse thousands of live events and on-demand streams for free. 
                Only pay when you find something you truly want to experience on any screen, anywhere.
              </p>
              <ul className="space-y-3">
                {[
                  "Pay on demand no monthly fees",
                  "HD streaming on TV, laptop & mobile",
                  "Live chat, polls & creator Q&As",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="w-5 h-5 rounded-full bg-red-600/15 flex items-center justify-center flex-shrink-0">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/tv">
                <Button className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 gap-2 mt-2">
                  Explore Content <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>

            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative order-1 lg:order-2"
            >

              <div className="relative z-10 grid grid-cols-2 gap-3">
                <img src="/image5.png" alt="img" className="rounded-xl shadow-lg w-full object-cover aspect-square" />
                <img src="/image6.png" alt="img" className="rounded-xl shadow-lg w-full object-cover aspect-square mt-6" />
                <img src="/cooking-show.jpg" alt="img" className="rounded-xl shadow-lg w-full object-cover aspect-square -mt-6" />
                <img src="/music-performance.jpg" alt="img" className="rounded-xl shadow-lg w-full object-cover aspect-square" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Why Join — covers both user types */}
      <WhyJoin />

      {/* 5. FAQ */}
      <FAQSection faqs={faqs} />

      {/* 8. Final CTA Banner */}

    <Dialog open={showNewsletterPopup} onOpenChange={(open) => {
  if (!open) {
    handleClosePopup()
  }
}}>
  <DialogContent 
    className="w-[calc(100%-2rem)] max-w-4xl max-h-[90vh] overflow-y-auto border-0 rounded-[2rem] p-0"
    overlayClassName="bg-black/50 backdrop-blur-sm"
    onKeyDown={(e) => {
      if (e.key === 'Escape') {
        handleClosePopup()
      }
    }}
  >
    {/* Close button - positioned absolute top-right */}
    <button
      onClick={handleClosePopup}
      className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors duration-200 md:bg-white/90 md:hover:bg-white md:text-gray-800"
      aria-label="Close dialog"
    >
      <X className="w-5 h-5" />
    </button>
    
    <NewsLetterSection source="landing_page" onSuccess={handleSubscriptionSuccess} />
  </DialogContent>
</Dialog>

  
    </div>
  )
}
