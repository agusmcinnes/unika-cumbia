"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const songs = [
  {
    title: "Esos Tus Ojitos",
    trackId: "5jFBPKaAOAXNrCB5riesLE",
    embedUrl: "https://open.spotify.com/embed/track/5jFBPKaAOAXNrCB5riesLE?utm_source=generator",
  },
  {
    title: "Que Me Van a Hablar De Amor",
    trackId: "2ILA0XMdaeZN852MKyRxz5",
    embedUrl: "https://open.spotify.com/embed/track/2ILA0XMdaeZN852MKyRxz5?utm_source=generator",
  },
  {
    title: "Noche de Fiesta",
    trackId: "5830gZAKxe1wskK3WMQiAh",
    embedUrl: "https://open.spotify.com/embed/track/5830gZAKxe1wskK3WMQiAh?utm_source=generator",
  },
]

export function SongsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="canciones"
      className="py-20 bg-gradient-to-br from-secondary/5 via-accent/10 to-primary/5"
    >
      <div className="container mx-auto px-4">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-slide-up" : "opacity-0 translate-y-10"}`}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
              <span className="text-primary">Nuestras</span> <span className="text-secondary">Canciones</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8"></div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
              Escucha nuestros éxitos más populares que hacen bailar a multitudes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {songs.map((song, index) => (
              <Card
                key={song.title}
                className="border-none transition-all duration-300 group hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-4 text-center text-primary group-hover:text-secondary transition-colors">
                    {song.title}
                  </h3>
                  
                  <div className="w-full">
                    <iframe
                      data-testid="embed-iframe"
                      style={{ borderRadius: "12px" }}
                      src={song.embedUrl}
                      width="100%"
                      height="352"
                      frameBorder="0"
                      allowFullScreen
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
