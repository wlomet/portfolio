import { useEffect, useRef, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Briefcase, Globe, Wrench, Robot, Gear } from '@phosphor-icons/react'

export function Services() {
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

  const services = [
    {
      icon: Briefcase,
      title: 'Applications web métier',
      description: 'Création d\'outils internes : CRM, ERP simplifié, outils de gestion, plateformes collaboratives.',
    },
    {
      icon: Globe,
      title: 'Plateformes avec comptes utilisateurs',
      description: 'Création de solutions avec différents rôles : administrateur, client, professionnel, utilisateur. Exemples : plateformes médicales, espaces clients, outils collaboratifs.',
    },
    {
      icon: Globe,
      title: 'Sites vitrines modernes',
      description: 'Création de sites rapides, responsive, optimisés SEO et adaptés aux mobiles. Technologies : React / HTML / CSS / JavaScript.',
    },
    {
      icon: Robot,
      title: 'Automatisation et intégrations',
      description: 'Création d\'outils : bots, scripts automatisés, connexions API, automatisation métier.',
    },
    {
      icon: Wrench,
      title: 'Maintenance et évolution',
      description: 'Amélioration d\'applications existantes : ajout de fonctionnalités, correction de bugs, optimisation, modernisation technique.',
    },
  ]

  return (
    <section id="services" ref={sectionRef} className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Solutions que je peux développer pour votre entreprise
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`transition-all duration-700 delay-${index * 100} hover:shadow-lg hover:-translate-y-1 hover:border-primary ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <CardHeader>
                  <service.icon size={40} className="text-primary mb-3" />
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
