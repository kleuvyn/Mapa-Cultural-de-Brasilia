"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, DollarSign, ArrowRight } from "lucide-react"
import Link from "next/link"

interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  category: string
  price: string
  organizer: string
  image?: string
  status: "upcoming" | "ongoing" | "finished"
}

const eventCategories = [
  { id: "exposicao", name: "Exposição" },
  { id: "teatro", name: "Teatro" },
  { id: "musica", name: "Música" },
  { id: "literatura", name: "Literatura" },
  { id: "cinema", name: "Cinema" },
  { id: "danca", name: "Dança" },
  { id: "workshop", name: "Workshop" },
  { id: "palestra", name: "Palestra" },
  { id: "festival", name: "Festival" },
  { id: "outros", name: "Outros" },
]

export function EventsSection() {
  const [events, setEvents] = useState<Event[]>([])

  useEffect(() => {
    const savedEvents = JSON.parse(localStorage.getItem("cultural-events") || "[]")
    // Show only upcoming and ongoing events, sorted by date
    const activeEvents = savedEvents
      .filter((event: Event) => event.status === "upcoming" || event.status === "ongoing")
      .sort((a: Event, b: Event) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 3) // Show only first 3 events
    setEvents(activeEvents)
  }, [])

  if (events.length === 0) {
    return null
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge variant="default">Próximo</Badge>
      case "ongoing":
        return <Badge variant="secondary">Em Andamento</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Eventos em Destaque</h2>
          <p className="text-muted-foreground">Não perca os próximos eventos culturais de Brasília</p>
        </div>
        <Link href="/eventos">
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            Ver Todos
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <Card key={event.id} className="card-hover overflow-hidden">
            {event.image && (
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={event.image || "/placeholder.svg"}
                  alt={event.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg?key=event-home"
                  }}
                />
              </div>
            )}

            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2">{event.title}</CardTitle>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary">{eventCategories.find((cat) => cat.id === event.category)?.name}</Badge>
                    {getStatusBadge(event.status)}
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span className="font-medium text-primary">
                    {new Date(event.date).toLocaleDateString("pt-BR")} às {event.time}
                  </span>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{event.location}</span>
                </div>

                {event.price && (
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{event.price}</span>
                  </div>
                )}

                <p className="text-muted-foreground mt-2 line-clamp-2">{event.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
