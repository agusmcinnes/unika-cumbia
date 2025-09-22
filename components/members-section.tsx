"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"

const members = [
  {
    name: "Carlos Rodríguez",
    role: "Vocalista Principal",
    image: "/cantante-de-cumbia-con-micr-fono.jpg",
  },
  {
    name: "María González",
    role: "Acordeón",
    image: "/mujer-tocando-acorde-n.jpg",
  },
  {
    name: "Diego Martínez",
    role: "Bajo",
    image: "/bajista-en-concierto.jpg",
  },
  {
    name: "Ana López",
    role: "Percusión",
    image: "/mujer-tocando-percusi-n.jpg",
  },
  {
    name: "Roberto Silva",
    role: "Guitarra",
    image: "/guitarrista-de-cumbia.jpg",
  },
]

export function MembersSection() {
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
    <section ref={sectionRef} id="integrantes" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-slide-up" : "opacity-0 translate-y-10"}`}>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
              <span className="text-secondary">Nuestros</span> <span className="text-primary">Integrantes</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary mx-auto mb-8"></div>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
              Conoce a los talentosos músicos que dan vida a La Unik&apos;a Cumbia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {members.map((member, index) => (
              <Card
                key={member.name}
                className="border-none shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 bg-card/50 backdrop-blur-sm"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="relative mb-6 overflow-hidden rounded-full mx-auto w-32 h-32">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-secondary group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-muted-foreground text-sm font-medium">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
