import { ShieldQuestion } from "lucide-react"
import HeroSection2 from "../_component/heroSection"
import FAQSection, { type FAQItem } from "../_component/FAQSection"

const FAQPage = () => {
  const faqs: FAQItem[] = [
    {
      q: "What is Xonnect and how does it work?",
      a: "Xonnect is a comprehensive creator platform that combines live streaming, community building, and monetization tools. Creators can broadcast content, build engaged communities, and earn revenue through subscriptions, tips, and premium content sales.",
    },
    {
      q: "How do I create an account?",
      a: "Simply click 'Get Started' on our homepage and follow the signup process. You'll provide basic information, set up your creator profile, and verify your account.",
    },
    {
      q: "Is Xonnect free to use?",
      a: "Yes! Creating an account is free for both viewers and creators. Viewers only pay when they choose to unlock a specific stream or event.",
    },
    {
      q: "What equipment do I need to start streaming?",
      a: "You can start with a device with a camera and a stable internet connection. For better quality, we recommend a dedicated microphone and webcam. A 5 Mbps upload speed is a good baseline for HD streaming.",
    },
    {
      q: "How does the pay-on-demand model work?",
      a: "Creators set a price for a stream or event. Viewers pay a one-time fee to access it, with no mandatory monthly subscription.",
    },
    {
      q: "How do creators get paid?",
      a: "Creators earn directly from the views and purchases on their content. Payouts are processed securely and can be tracked through the creator dashboard.",
    },
    {
      q: "What streaming quality does Xonnect support?",
      a: "We support HD and 4K streaming where supported by the creator's setup and your internet connection.",
    },
    {
      q: "Can I upload pre-recorded videos?",
      a: "Yes. Creators can publish on-demand videos and create premium content libraries in addition to streaming live.",
    },
    {
      q: "How do community features work?",
      a: "Creators can build communities with member tiers, exclusive content, discussions, and events, supported by moderation tools and engagement analytics.",
    },
    {
      q: "Can I customize my channel?",
      a: "Yes. Creators can personalize their profile and channel branding with their own identity, links, and content.",
    },
    {
      q: "What internet speed do I need for streaming?",
      a: "A minimum of 5 Mbps upload is recommended for 720p, 10 Mbps for 1080p, and 25 Mbps for 4K. A stable connection is essential.",
    },
    {
      q: "How do I troubleshoot streaming issues?",
      a: "Check your internet connection, close unnecessary applications, verify your device permissions, and review the streaming setup guide.",
    },
    {
      q: "Is my content and data secure?",
      a: "Yes. Xonnect uses industry-standard encryption and secure payment providers to protect your transactions and personal data.",
    },
    {
      q: "How do I contact support?",
      a: "Use the support and contact options in the Xonnect website or dashboard to get help from our support team.",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection2
        title="Frequently Asked Questions "
        iconTitle="Our FAQ "
      />
      <FAQSection
        faqs={faqs}
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Find clear answers to the most common questions about Xonnect."
      />
    </div>
  )
}

export default FAQPage
