"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Music, Star, Sparkles } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToContact = () => {
    const element = document.getElementById("contacto")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-accent/20 to-secondary/10 pb-20"
    >
      {/* Musical Notes Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="musical-note top-20 left-10 text-primary" style={{ animationDelay: "0s" }}>
          ♪
        </div>
        <div className="musical-note top-32 right-20 text-secondary" style={{ animationDelay: "1s" }}>
          ♫
        </div>
        <div className="musical-note bottom-40 left-20 text-accent" style={{ animationDelay: "2s" }}>
          ♪
        </div>
        <div className="musical-note bottom-20 right-10 text-primary" style={{ animationDelay: "0.5s" }}>
          ♫
        </div>
        <div className="musical-note top-1/2 left-1/4 text-secondary" style={{ animationDelay: "1.5s" }}>
          ♪
        </div>
        <div className="musical-note top-1/3 right-1/3 text-accent" style={{ animationDelay: "2.5s" }}>
          ♫
        </div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className={"pt-20"}>
          {/* Logo Placeholder */}
          <div className="mb-8 flex justify-center">
            <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
              <img
                src="/logo-unika.png"
                alt="La Unik'a Cumbia Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-7xl font-bold mb-4 text-balance">
            <span className="text-primary">La Unik&apos;a</span> <span className="text-secondary">Cumbia</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-8 text-muted-foreground text-balance">Cumbia para todos tus eventos</p>

          {/* Decorative Elements */}
          <div className="flex justify-center items-center gap-4 mb-8">
            <Star className="text-accent animate-float" size={24} />
            <Music className="text-primary animate-float" size={32} style={{ animationDelay: "0.5s" }} />
            <Sparkles className="text-secondary animate-float" size={28} style={{ animationDelay: "1s" }} />
          </div>

          {/* CTA Button */}
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold animate-pulse-glow"
          >
            Contrataciones
          </Button>

          {/* Additional Info */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">5+</div>
              <div className="text-sm text-muted-foreground">Años de experiencia</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary">100+</div>
              <div className="text-sm text-muted-foreground">Eventos realizados</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">24/7</div>
              <div className="text-sm text-muted-foreground">Disponibilidad</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
