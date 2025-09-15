"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Phone, Globe } from "lucide-react"
import type { CategoryData } from "@/lib/cultural-data"

interface CategorySectionProps {
  category: CategoryData
}

export function CategorySection({ category }: CategorySectionProps) {
  const Icon = category.icon

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-foreground">{category.name}</h2>
          <p className="text-muted-foreground">{category.places.length} locais encontrados</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.places.map((place, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-200 bg-card border-border">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg text-card-foreground text-balance">{place.name}</CardTitle>
                {place.specialty && (
                  <Badge variant="secondary" className="ml-2 shrink-0">
                    {place.specialty}
                  </Badge>
                )}
              </div>
              <CardDescription className="text-pretty">{place.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span className="text-pretty">{place.address}</span>
              </div>

              {place.hours && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>{place.hours}</span>
                </div>
              )}

              {place.phone && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{place.phone}</span>
                </div>
              )}

              {place.website && (
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <a
                    href={place.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Visitar site
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
