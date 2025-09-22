"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Music2, Users, Heart, Mic } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="nosotros" className="py-20 bg-accent/5">
      <div className="container mx-auto px-4">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-slide-up" : "opacity-0 translate-y-10"}`}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
              <span className="text-primary">Sobre</span> <span className="text-secondary">Nosotros</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Story Content */}
            <div className="space-y-6">
              <Card className="border-none shadow-xl bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Music2 className="w-8 h-8 text-primary" />
                    <h3 className="text-3xl font-bold text-primary">Nuestra Historia</h3>
                  </div>
                  
                  <div className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      La Unik&apos;a Cumbia nació del amor por la música tradicional argentina y la pasión por hacer
                      bailar a la gente. Desde nuestros inicios, hemos llevado la alegría de la cumbia a cientos de
                      eventos, creando momentos inolvidables para nuestro público.
                    </p>
                    
                    <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary"></div>
                    
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      Nuestro estilo único combina los ritmos clásicos de la cumbia con toques modernos, creando una
                      experiencia musical que conecta con todas las generaciones. Cada presentación es una fiesta
                      garantizada.
                    </p>
                    
                    <div className="bg-gradient-to-r from-secondary/10 to-primary/10 p-6 rounded-lg border-l-4 border-secondary">
                      <h4 className="text-xl font-bold mb-3 text-secondary flex items-center gap-2">
                        <Mic className="w-5 h-5" />
                        Nuestro Estilo
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        Interpretamos cumbia villera, cumbia santafesina y los grandes éxitos que hacen vibrar a multitudes.
                        Nuestro repertorio incluye tanto clásicos atemporales como versiones renovadas de hits actuales,
                        siempre manteniendo la esencia que nos caracteriza.
                      </p>
                    </div>

                    {/* Features Icons */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
                        <Users className="w-6 h-6 text-primary" />
                        <div>
                          <p className="font-semibold text-sm">+5 años</p>
                          <p className="text-xs text-muted-foreground">de experiencia</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/5 border border-secondary/20">
                        <Heart className="w-6 h-6 text-secondary" />
                        <div>
                          <p className="font-semibold text-sm">100% Pasión</p>
                          <p className="text-xs text-muted-foreground">por la cumbia</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Group Photo */}
            <div className="space-y-6">
              <Card className="border-none shadow-xl bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm overflow-hidden p-0">
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src="/grupo-unika.png"
                      alt="La Unik'a Cumbia - Grupo musical"
                      width={600}
                      height={400}
                      className="w-full h-[400px] object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white mb-2">La Unik&apos;a Cumbia</h3>
                      <p className="text-white/90 text-sm">
                        Un grupo que vive y respira la música cumbia argentina
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Stats Card */}
              <Card className="border-none shadow-lg bg-gradient-to-r from-primary/10 to-secondary/10">
                <CardContent className="p-6">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">500+</div>
                      <div className="text-xs text-muted-foreground">Shows realizados</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-secondary mb-1">50+</div>
                      <div className="text-xs text-muted-foreground">Canciones</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">100%</div>
                      <div className="text-xs text-muted-foreground">Diversión</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
