import { useEffect, useRef, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Briefcase, Code, Globe, MapPin, Laptop } from '@phosphor-icons/react'

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const stats = [
    { icon: Briefcase, label: '3+ années', sublabel: "d'expérience professionnelle" },
    { icon: Code, label: 'Applications métier', sublabel: 'développées & déployées en entreprise' },
    { icon: Laptop, label: 'Projets freelance', sublabel: 'livrés à des clients' },
    { icon: Globe, label: 'Stack Full-Stack', sublabel: 'Laravel / React / Django' },
  ]

  return (
    <section id="a-propos" ref={sectionRef} className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            À propos
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="max-w-3xl mx-auto space-y-6 text-lg text-muted-foreground text-center mb-16">
            <p>
              Développeur Full-Stack autonome spécialisé dans la conception d'applications web complètes.
            </p>
            <p>
              Je prends en charge les projets de bout en bout : conception, développement, déploiement et maintenance.
            </p>
            <p>
              Mon expérience professionnelle m'a permis de développer des applications métiers utilisées quotidiennement en entreprise, avec des problématiques concrètes : gestion logistique, administration, facturation, automatisation et communication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className={`transition-all duration-700 delay-${index * 100} hover:shadow-lg hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <CardContent className="p-6 text-center space-y-3">
                  <stat.icon size={40} className="mx-auto text-primary" />
                  <div className="font-bold text-lg text-foreground">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.sublabel}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
