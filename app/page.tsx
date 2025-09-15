"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { CategorySection } from "@/components/category-section"
import { EventsSection } from "@/components/events-section"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { CategoryCards } from "@/components/category-cards"
import { culturalData } from "@/lib/cultural-data"

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [dynamicPlaces, setDynamicPlaces] = useState([])

  useEffect(() => {
    // Load dynamic places from localStorage
    const savedPlaces = JSON.parse(localStorage.getItem("cultural-places") || "[]")
    setDynamicPlaces(savedPlaces)
  }, [])

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F8F8FF" }}>
      <Header activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      <main>
        <HeroSection />

        <CategoryCards setActiveCategory={setActiveCategory} />

        <div className="container mx-auto px-4 py-8">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

          <EventsSection />

          <div id="categories" className="space-y-12">
            {culturalData
              .filter((category) => {
                const matchesSearch =
                  searchTerm === "" ||
                  category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  category.places.some(
                    (place: any) =>
                      place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      place.description.toLowerCase().includes(searchTerm.toLowerCase()),
                  )

                const matchesCategory = activeCategory === null || category.id === activeCategory

                return matchesSearch && matchesCategory
              })
              .map((category) => (
                <div key={category.id} id={`category-${category.id}`}>
                  <CategorySection category={category} />
                </div>
              ))}
          </div>

          {culturalData.filter((category) => {
            const matchesSearch =
              searchTerm === "" ||
              category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              category.places.some(
                (place: any) =>
                  place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  place.description.toLowerCase().includes(searchTerm.toLowerCase()),
              )
            const matchesCategory = activeCategory === null || category.id === activeCategory
            return matchesSearch && matchesCategory
          }).length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg font-merriweather" style={{ color: "#58656B" }}>
                Nenhum resultado encontrado para "{searchTerm}". Tente outro termo de busca.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}