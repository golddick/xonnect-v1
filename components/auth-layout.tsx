'use client'

import Link from 'next/link';
import Image from 'next/image';
import { ReactNode } from 'react'

export default function AuthLayout({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) {
  return (
    <div className="dark relative min-h-screen grid grid-cols-1 md:grid-cols-2 overflow-hidden bg-background">
      <div className="relative z-10 hidden min-h-screen flex-col overflow-hidden rounded-r-[7rem] bg-[#080808] px-8 py-6 md:flex md:px-12 md:py-7">
        <div
          aria-hidden="true"
          className="absolute inset-0 grid"
          style={{
            gridTemplateColumns: "repeat(10, minmax(0, 1fr))",
            gridTemplateRows: "repeat(14, minmax(0, 1fr))",
          }}
        >
          {Array.from({ length: 140 }, (_, index) => (
            <div
              key={index}
              className="grid-cell-glow border border-white/[0.035]"
              style={{ animationDelay: `${(index * 16) / 140}s` }}
            />
          ))}
        </div>

        <Link
          href="/"
          className="relative z-10 inline-flex w-fit items-center gap-3 px-3 py-2"
        >
          <Image
            src="/xonnect-logo.png"
            alt="Xonnect"
            width={36}
            height={36}
            className="rounded-lg"
          />
          <span className="text-xl font-semibold text-white">Xonnect</span>
        </Link>

        <div className="relative z-10 mt-auto max-w-lg pb-2 text-left text-white">
          <div className="mb-8 inline-block">
            <Link href="/" className="inline-flex">
              <h1 className="text-6xl font-bold animate-fade-in md:text-7xl">
                XONNECT
              </h1>
            </Link>
          </div>

          <div className="mt-8 space-y-6">
            <p className="text-xl font-medium text-white/90 animate-fade-in-delay">
              Bringing the world experience to you
            </p>
            <div className="flex flex-col items-start space-y-3">
              <div className="flex items-center justify-center gap-3 text-white/80 animate-fade-in-delay-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span>Stream. Create. Connect.</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-white/80 animate-fade-in-delay-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span>Premium content at your fingertips</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-white/80 animate-fade-in-delay-4">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span>Where creators become superstars</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="relative z-10 flex items-center justify-center p-6 md:p-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{title}</h2>
            <p className="text-muted-foreground">{subtitle}</p>
          </div>

          <div className="rounded-2xl border border-border bg-background p-8 backdrop-blur-xl">
            {children}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out 0.2s backwards;
        }

        .animate-fade-in-delay {
          animation: fadeIn 0.8s ease-out 0.6s backwards;
        }

        .animate-fade-in-delay-2 {
          animation: fadeIn 0.8s ease-out 0.8s backwards;
        }

        .animate-fade-in-delay-3 {
          animation: fadeIn 0.8s ease-out 1s backwards;
        }

        .animate-fade-in-delay-4 {
          animation: fadeIn 0.8s ease-out 1.2s backwards;
        }

        @keyframes gridCellGlow {
          0%,
          100% {
            background-color: transparent;
            box-shadow: inset 0 0 0 rgba(220, 38, 38, 0);
          }
          1% {
            background-color: rgba(220, 38, 38, 0.08);
            box-shadow: inset 0 0 16px rgba(220, 38, 38, 0.16), 0 0 10px rgba(220, 38, 38, 0.1);
          }
          2% {
            background-color: rgba(220, 38, 38, 0.12);
            box-shadow: inset 0 0 28px rgba(220, 38, 38, 0.24), 0 0 18px rgba(220, 38, 38, 0.16);
          }
          4% {
            background-color: transparent;
            box-shadow: inset 0 0 0 rgba(220, 38, 38, 0);
          }
        }

        .grid-cell-glow {
          animation: gridCellGlow 16s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .grid-cell-glow {
            animation: none;
          }
        }
      `}</style>
    </div>
  )
}
