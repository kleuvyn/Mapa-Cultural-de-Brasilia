import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/panoramic-view-of-bras-lia-with-modern-architectur.jpg"
          alt="Vista panorâmica de Brasília"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-montserrat font-bold mb-6 text-balance">
            Guia Cultural de Brasília
          </h1>
          <p className="text-xl md:text-2xl font-merriweather max-w-3xl mx-auto text-pretty leading-relaxed">
            Descubra os tesouros culturais da capital federal. De livrarias históricas a teatros modernos, explore a
            rica diversidade cultural que Brasília tem a oferecer.
          </p>
        </div>
      </div>
    </section>
  )
}
