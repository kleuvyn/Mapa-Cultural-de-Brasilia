"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { ImageUpload } from "@/components/image-upload"
import { Plus, Edit, Trash2, MapPin, Phone, Clock } from "lucide-react"

interface Place {
  id: string
  name: string
  address: string
  description: string
  category: string
  phone?: string
  hours?: string
  image?: string
}

interface PlaceManagerProps {
  onStatsUpdate: (stats: { totalPlaces: number }) => void
}

const categories = [
  { id: "livrarias", name: "Livrarias & Sebos" },
  { id: "bibliotecas", name: "Bibliotecas" },
  { id: "cafes", name: "Cafés" },
  { id: "bares", name: "Bares de Jazz & Rock" },
  { id: "teatros", name: "Teatros" },
  { id: "espacos-kids", name: "Espaços Kids & Ludotecas" },
]

export function PlaceManager({ onStatsUpdate }: PlaceManagerProps) {
  const [places, setPlaces] = useState<Place[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPlace, setEditingPlace] = useState<Place | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    description: "",
    category: "",
    phone: "",
    hours: "",
    image: "",
  })
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  useEffect(() => {
    loadPlaces()
  }, [])

  const loadPlaces = () => {
    const savedPlaces = JSON.parse(localStorage.getItem("cultural-places") || "[]")
    setPlaces(savedPlaces)
    onStatsUpdate({ totalPlaces: savedPlaces.length })
  }

  const savePlaces = (newPlaces: Place[]) => {
    localStorage.setItem("cultural-places", JSON.stringify(newPlaces))
    setPlaces(newPlaces)
    onStatsUpdate({ totalPlaces: newPlaces.length })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingPlace) {
      // Update existing place
      const updatedPlaces = places.map((place) =>
        place.id === editingPlace.id ? { ...formData, id: editingPlace.id } : place,
      )
      savePlaces(updatedPlaces)
    } else {
      // Add new place
      const newPlace: Place = {
        ...formData,
        id: Date.now().toString(),
      }
      savePlaces([...places, newPlace])
    }

    resetForm()
  }

  const handleEdit = (place: Place) => {
    setEditingPlace(place)
    setFormData({
      name: place.name,
      address: place.address,
      description: place.description,
      category: place.category,
      phone: place.phone || "",
      hours: place.hours || "",
      image: place.image || "",
    })
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja excluir este local?")) {
      const updatedPlaces = places.filter((place) => place.id !== id)
      savePlaces(updatedPlaces)
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      address: "",
      description: "",
      category: "",
      phone: "",
      hours: "",
      image: "",
    })
    setEditingPlace(null)
    setIsDialogOpen(false)
  }

  const filteredPlaces = places.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      place.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || place.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Gerenciar Locais</h2>
          <p className="text-muted-foreground">Adicione, edite ou remova locais culturais</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => resetForm()} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Adicionar Local
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingPlace ? "Editar Local" : "Adicionar Novo Local"}</DialogTitle>
              <DialogDescription>Preencha as informações do local cultural</DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome do Local *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Livraria da Vila"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Categoria *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Endereço *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Ex: SCS Quadra 4, Bloco A, Loja 34"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva o local, suas características e diferenciais..."
                  rows={3}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(61) 99999-9999"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hours">Horário de Funcionamento</Label>
                  <Input
                    id="hours"
                    value={formData.hours}
                    onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
                    placeholder="Ex: Seg-Sex 9h-18h"
                  />
                </div>
              </div>

              <ImageUpload
                value={formData.image}
                onChange={(url) => setFormData({ ...formData, image: url })}
                label="Foto do Local"
              />

              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancelar
                </Button>
                <Button type="submit">{editingPlace ? "Atualizar" : "Adicionar"}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Buscar locais..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="max-w-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as categorias</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Places List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlaces.map((place) => (
          <Card key={place.id} className="card-hover overflow-hidden">
            {place.image && (
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={place.image || "/placeholder.svg"}
                  alt={place.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/local-cultural.jpg"
                  }}
                />
              </div>
            )}

            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg">{place.name}</CardTitle>
                  <Badge variant="secondary" className="mt-1">
                    {categories.find((cat) => cat.id === place.category)?.name}
                  </Badge>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(place)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(place.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{place.address}</span>
                </div>
                {place.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{place.phone}</span>
                  </div>
                )}
                {place.hours && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{place.hours}</span>
                  </div>
                )}
                <p className="text-muted-foreground mt-2">{place.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPlaces.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">
              {places.length === 0
                ? "Nenhum local cadastrado ainda. Adicione o primeiro!"
                : "Nenhum local encontrado com os filtros aplicados."}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
