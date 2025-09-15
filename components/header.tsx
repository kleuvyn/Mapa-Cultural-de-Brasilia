"use client"

import { Button } from "@/components/ui/button"
import { BookOpen, Building2, Coffee, Music, Theater, Baby, Settings, Calendar } from "lucide-react"
import Link from "next/link"

interface HeaderProps {
  activeCategory: string | null
  setActiveCategory: (category: string | null) => void
}

const categories = [
  { id: "livrarias", name: "Livrarias & Sebos", icon: BookOpen },
  { id: "bibliotecas", name: "Bibliotecas", icon: Building2 },
  { id: "cafes", name: "Cafés", icon: Coffee },
  { id: "bares", name: "Bares de Jazz & Rock", icon: Music },
  { id: "teatros", name: "Teatros", icon: Theater },
  { id: "kids", name: "Espaços Kids & Ludotecas", icon: Baby },
]

export function Header({ activeCategory, setActiveCategory }: HeaderProps) {
  const scrollToSection = (categoryId: string | null) => {
    setActiveCategory(categoryId)

    setTimeout(() => {
      if (categoryId) {
        const element = document.getElementById(`category-${categoryId}`)
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      } else {
        const element = document.getElementById("categories")
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }
    }, 100)
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-semibold text-primary hover:text-primary/80 transition-colors">
              Mapa Cultural de Brasília
            </Link>
            <div className="flex items-center gap-2">
              <Link href="/eventos">
                <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                  <Calendar className="h-4 w-4" />
                  <span className="hidden sm:inline">Eventos</span>
                </Button>
              </Link>

              <Button
                variant={activeCategory === null ? "default" : "outline"}
                onClick={() => scrollToSection(null)}
                className="hidden md:flex"
              >
                Todas as Categorias
              </Button>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  onClick={() => scrollToSection(activeCategory === category.id ? null : category.id)}
                  className="flex items-center gap-2 text-sm"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{category.name}</span>
                  <span className="sm:hidden">{category.name.split(" ")[0]}</span>
                </Button>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}
