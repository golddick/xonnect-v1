"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  CalendarDays,
  Search,
  Ticket,
  MapPin,
  ArrowRight,
  Video,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { PublicTicketEvent } from "@/lib/tickets"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type TicketsResponse = {
  events: PublicTicketEvent[]
  total: number
}

function formatCurrency(amount: number) {
  if (amount === 0) return "Free"
  return `NGN ${amount.toLocaleString()}`
}

function formatDate(dateString: string | null) {
  if (!dateString) return "Date not set"

  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) return "Date not set"

  return new Intl.DateTimeFormat("en-NG", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date)
}

function formatLocation(event: PublicTicketEvent) {
  return (
    event.locationName ||
    event.locationFullAddress ||
    event.address ||
    event.locationCountry ||
    "Online"
  )
}

function formatEventType(eventType: PublicTicketEvent["eventType"]) {
  if (eventType === "hybrid") return "Hybrid"
  if (eventType === "venue") return "Venue"
  return "Streaming"
}

export default function TicketsPage() {
  const [events, setEvents] = useState<PublicTicketEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [search, setSearch] = useState("")

  useEffect(() => {
    let active = true

    async function loadTickets() {
      try {
        setLoading(true)
        setError("")

        const response = await fetch("/api/tickets", {
          cache: "no-store",
        })
        const data = (await response.json()) as TicketsResponse & { message?: string }

        if (!response.ok) {
          throw new Error(data.message ?? "Failed to load tickets")
        }

        if (active) {
          setEvents(data.events ?? [])
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load tickets")
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void loadTickets()

    return () => {
      active = false
    }
  }, [])

  const filteredEvents = useMemo(() => {
    const searchTerm = search.trim().toLowerCase()

    return events.filter((event) => {
      const matchesSearch =
        searchTerm.length === 0 ||
        event.title.toLowerCase().includes(searchTerm) ||
        event.creator.fullName.toLowerCase().includes(searchTerm) ||
        event.description?.toLowerCase().includes(searchTerm) ||
        event.tickets.some((ticket) => ticket.ticketType.toLowerCase().includes(searchTerm))

      return matchesSearch
    })
  }, [events, search])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="hero-grid px-4 pb-8 pt-[68px] sm:px-6">
        <header className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-destructive/50 bg-background/70 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
            Our Tickets
          </span>
          <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl">
            Your Front Row Seat.
          </h1>
        </header>

        <div className="mx-auto mt-8 w-full ">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search events, creators"
              className="h-9 border-border bg-background/80 pl-10 text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>
      </div>

      <main className="mx-auto w-full px-4 py-1 sm:px-6">
        {loading ? (
          <div className="mx-auto grid max-w-[820px] gap-x-8 gap-y-9 sm:grid-cols-3">
            {Array.from({ length: 3}).map((_, index) => (
              <div key={index} className="h-[326px] animate-pulse rounded-xl border border-border bg-card" />
            ))}
          </div>
        ) : error ? (
          <div className="mx-auto max-w-[820px] rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="mx-auto flex min-h-[40vh] max-w-[820px] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border bg-card/40 px-6 text-center">
            <Ticket className="h-10 w-10 text-muted-foreground" />
            <p className="text-lg font-medium">No events found</p>
            <p className="max-w-md text-sm text-muted-foreground">
              Try a different search term.
            </p>
          </div>
        ) : (
          <div className="mx-auto grid  gap-x-8 gap-y-9 sm:grid-cols-3">
            {filteredEvents.map((event) => (
              <Link key={event.id} href={`/tickets/${event.id}`} className="group">
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors group-hover:border-destructive/50">
                  <div className="relative aspect-[16/9] border-b border-border bg-muted">
                    {event.thumbnailUrl ? (
                      <img
                        src={event.thumbnailUrl}
                        alt={event.title}
                        className="h-full w-full object-cover"
                        onError={(eventImage) => {
                          ;(eventImage.target as HTMLImageElement).style.display = "none"
                        }}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Video className="h-12 w-12 text-muted-foreground" />
                      </div>
                    )}

                    <div className="absolute left-2 top-2 flex flex-wrap gap-2">
                      <Badge variant="secondary" className="rounded-full bg-background/90 px-2 py-0.5 text-[10px] text-foreground">
                        {formatEventType(event.eventType)}
                      </Badge>
                    </div>

                    <div className="absolute bottom-2 right-2">
                      <Badge variant="secondary" className="rounded-full bg-background/90 px-2 py-0.5 text-[10px] text-foreground">
                        {formatCurrency(event.minPrice)}{event.maxPrice !== event.minPrice ? ` - ${formatCurrency(event.maxPrice)}` : ""}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-4">
                   
                    <div className="grid gap-2 w-full text-xs text-muted-foreground">
                     <h2 className="line-clamp-2 text-base font-bold leading-snug text-foreground">
                      {event.title}
                    </h2>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                          <span className="line-clamp-1">{formatLocation(event)}</span>
                        </div>

                        <div className="flex items-center gap-2">
                        <span>{formatDate(event.scheduledAt)}</span>
                      </div>

                        {/* <div className="flex items-center gap-2">
                          <Ticket className="h-3.5 w-3.5 shrink-0" />
                          <span>{event.ticketCount} {event.ticketCount === 1 ? "ticket type" : "ticket types"}</span>
                        </div> */}
                    </div>
                      
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3">
                      <div className="flex min-w-0 items-center gap-2 text-xs text-foreground">
                        <Avatar className="h-5 w-5 shrink-0">
                          <AvatarImage src={event.creator.avatarUrl ?? undefined} alt="" />
                          <AvatarFallback className="bg-muted text-[9px] text-foreground">
                            {event.creator.fullName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="truncate">{event.creator.fullName}</span>
                      </div>
                      <div className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-destructive transition-colors group-hover:text-destructive/80">
                        Open
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
