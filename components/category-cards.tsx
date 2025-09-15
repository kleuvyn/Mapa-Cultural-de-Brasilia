"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Book, Coffee, Music, Theater, Baby, Library } from "lucide-react"
import Link from "next/link"

interface CategoryCardsProps {
  setActiveCategory: (category: string | null) => void
}

export function CategoryCards({ setActiveCategory }: CategoryCardsProps) {
  const categories = [
    {
      id: "livrarias",
      name: "Livrarias & Sebos",
      icon: Book,
      color: "from-blue-400 to-indigo-500",
      description: "Descubra livrarias únicas e sebos com raridades",
    },
    {
      id: "cafes",
      name: "Cafés",
      icon: Coffee,
      color: "from-yellow-400 to-amber-500",
      description: "Cafés aconchegantes para relaxar e trabalhar",
    },
    {
      id: "bares",
      name: "Bares de Jazz & Rock",
      icon: Music,
      color: "from-red-400 to-pink-500",
      description: "Música ao vivo e ambiente descontraído",
    },
    {
      id: "teatros",
      name: "Teatros",
      icon: Theater,
      color: "from-green-400 to-teal-500",
      description: "Espetáculos e apresentações culturais",
    },
    {
      id: "espacos-kids",
      name: "Espaços Kids",
      icon: Baby,
      color: "from-purple-400 to-violet-500",
      description: "Diversão e aprendizado para as crianças",
    },
    {
      id: "bibliotecas",
      name: "Bibliotecas",
      icon: Library,
      color: "from-gray-400 to-slate-500",
      description: "Espaços de conhecimento e estudo",
    },
  ]

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-montserrat font-bold text-center mb-4 text-gray-800 dark:text-gray-100">
          Explore por Categoria
        </h2>
        <p className="text-lg font-merriweather text-center mb-12 max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
          Navegue pelas diferentes categorias culturais e descubra os melhores lugares de Brasília
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Card
                key={category.id}
                className="cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl border-0"
                onClick={() => {
                  setActiveCategory(category.id)
                  setTimeout(() => {
                    document.getElementById("categories")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    })
                  }, 100)
                }}
              >
                <CardContent className="p-8 text-center">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-gradient-to-r ${category.color}`}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-montserrat font-bold mb-2 text-gray-800 dark:text-gray-100">
                    {category.name}
                  </h3>
                  <p className="font-merriweather text-sm text-gray-600 dark:text-gray-300">
                    {category.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}