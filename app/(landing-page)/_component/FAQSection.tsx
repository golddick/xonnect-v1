"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"

export type FAQItem = {
  q: string
  a: string
}

type FAQSectionProps = {
  faqs: FAQItem[]
  eyebrow?: string
  title?: string
  description?: string
}

export default function FAQSection({
  faqs,
  eyebrow = "FAQ",
  title = "What's Xonnect?",
  description = "Everything you need to know about the platform answered clearly and honestly.",
}: FAQSectionProps) {
  return (
    <section className="relative z-10 px-4 py-20 sm:px-6 md:px-8">
      <div className="mx-auto max-w-4xl">
      

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <AccordionItem
                value={`item-${index}`}
                className="overflow-hidden rounded-xl border border-[#303030] bg-card"
              >
                <AccordionTrigger className="px-6 py-5 text-left text-sm font-semibold text-foreground transition-colors hover:no-underline sm:text-base dark:text-white data-[state=open]:text-red-500 dark:data-[state=open]:text-red-500">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
