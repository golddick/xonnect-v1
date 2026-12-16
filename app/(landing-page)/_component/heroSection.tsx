"use client"

import React from 'react'

import { motion } from "framer-motion"

interface HeroSectionProps {
    title: string
    iconTitle: string
    ICON?: React.ReactNode
    showBackgroundEffects?: boolean
    
}

const HeroSection2 = (props: HeroSectionProps) => {
  return (
    <div>
          {/* Hero Section */}
        <section className="relative mt-8 px-6 md:px-8 overflow-hidden">
         

          <div className="relative z-10 text-5xl md:text-6xl lg:text-7xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center space-x-2 bg-transparent border border-deepred text-foreground px-6 py-3 rounded-full text-sm font-medium backdrop-blur-sm mb-8">
                <span>{props.iconTitle}</span>
              </div>

              <h1 className="text-[64px]  items-center  max-w-4xl mx-auto font-black mb-6 leading-tight">
                    {props.title}
              </h1>

            </motion.div>
          </div>
        </section>
    </div>
  )
}

export default HeroSection2