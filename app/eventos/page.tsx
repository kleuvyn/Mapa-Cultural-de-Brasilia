"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, DollarSign, Users, Plus, Check, Loader2 } from "lucide-react"
import { v4 as uuidv4 } from 'uuid';
import { Button } from "react-day-picker"

interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  category: string
  price: string
  capacity?: string
  organizer: string
  image?: string
  status: "upcoming" | "ongoing" | "finished"
}

// Dados de categorias de evento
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

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [showAddForm, setShowAddForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    category: "",
    price: "",
    capacity: "",
    organizer: "",
  })

  useEffect(() => {
    const savedEvents = JSON.parse(localStorage.getItem("cultural-events") || "[]")
    const sortedEvents = savedEvents.sort(
      (a: Event, b: Event) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    )
    setEvents(sortedEvents)
  }, [])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge variant="default" className="bg-emerald-500 hover:bg-emerald-600 text-white">Próximo</Badge>
      case "ongoing":
        return <Badge variant="secondary" className="bg-sky-500 hover:bg-sky-600 text-white">Em Andamento</Badge>
      case "finished":
        return <Badge variant="outline" className="border-gray-400 text-gray-500">Finalizado</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || event.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || event.status === selectedStatus
    return matchesSearch && matchesCategory && matchesStatus
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({ ...prev, [id]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, category: value }))
  }
  
  const handleNewEventSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSuccess(false);

    const newEvent: Event = {
      ...formData,
      id: uuidv4(),
      status: "upcoming"
    };

    const updatedEvents = [...events, newEvent].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    setEvents(updatedEvents);
    localStorage.setItem("cultural-events", JSON.stringify(updatedEvents));

    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => {
        setIsSuccess(false);
        setFormData({ title: "", description: "", date: "", time: "", location: "", category: "", price: "", capacity: "", organizer: "" });
        setShowAddForm(false);
    }, 2000);
  };


  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header activeCategory={null} setActiveCategory={() => {}} />

      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Eventos Culturais</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Descubra todos os eventos culturais acontecendo em Brasília. Exposições, shows, teatros e muito mais.
          </p>
        </div>
        
        {/* Botão para adicionar evento */}
        <div className="flex justify-end mb-6">
            <Button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Adicionar Evento
            </Button>
        </div>
        
        {/* Formulário de Adição */}
        {showAddForm && (
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Adicionar Novo Evento</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleNewEventSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Título</Label>
                                <Input id="title" value={formData.title} onChange={handleInputChange} required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="organizer">Organizador</Label>
                                <Input id="organizer" value={formData.organizer} onChange={handleInputChange} required />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Descrição</Label>
                            <Textarea id="description" value={formData.description} onChange={handleInputChange} required rows={3} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="date">Data</Label>
                                <Input id="date" type="date" value={formData.date} onChange={handleInputChange} required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="time">Horário</Label>
                                <Input id="time" type="time" value={formData.time} onChange={handleInputChange} required />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="location">Local</Label>
                            <Input id="location" value={formData.location} onChange={handleInputChange} required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="category">Categoria</Label>
                             <Select value={formData.category} onValueChange={handleSelectChange} required>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selecione a categoria" />
                                </SelectTrigger>
                                <SelectContent>
                                  {eventCategories.map((cat) => (
                                    <SelectItem key={cat.id} value={cat.id}>
                                      {cat.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label htmlFor="price">Preço</Label>
                                <Input id="price" value={formData.price} onChange={handleInputChange} placeholder="Ex: Gratuito" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="capacity">Capacidade</Label>
                                <Input id="capacity" value={formData.capacity} onChange={handleInputChange} placeholder="Ex: 50 pessoas" />
                            </div>
                        </div>
                        <Button type="submit" className="w-full" disabled={isSubmitting || isSuccess}>
                            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {isSuccess && <Check className="mr-2 h-4 w-4" />}
                            {isSuccess ? "Evento Publicado!" : "Publicar Evento"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        )}

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Input
            placeholder="Buscar eventos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-sm"
          />
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="max-w-sm">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as categorias</SelectItem>
              {eventCategories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="max-w-sm">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os status</SelectItem>
              <SelectItem value="upcoming">Próximos</SelectItem>
              <SelectItem value="ongoing">Em Andamento</SelectItem>
              <SelectItem value="finished">Finalizados</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => (
            <Card key={event.id} className="card-hover overflow-hidden transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
              {event.image && (
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg?key=events-page"
                    }}
                  />
                </div>
              )}

              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg line-clamp-2">{event.title}</CardTitle>
                    <div className="flex gap-2 mt-2">
                      <Badge className="bg-purple-600 hover:bg-purple-700 text-white">
                        {eventCategories.find((cat) => cat.id === event.category)?.name}
                      </Badge>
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

                  {event.capacity && (
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{event.capacity}</span>
                    </div>
                  )}

                  <p className="text-muted-foreground mt-2 line-clamp-3">{event.description}</p>

                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground">
                      <strong>Organizador:</strong> {event.organizer}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                {events.length === 0
                  ? "Nenhum evento cadastrado ainda."
                  : "Nenhum evento encontrado com os filtros aplicados."}
              </p>
            </CardContent>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  )
}