import { useEffect, useRef, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Briefcase, Calendar } from '@phosphor-icons/react'

export function Experience() {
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

  const experiences = [
    {
      company: 'Intergate Logistic',
      role: 'Développeur Full-Stack',
      type: 'CDI',
      period: 'Septembre 2025 - Aujourd\'hui',
      location: 'Évry, France',
      logo: '/logo/logo_logistic.png',
      description: 'Développement et maintenance d\'une application web intranet utilisée quotidiennement par l\'entreprise.',
      missions: [
        'Développement Laravel / PHP',
        'Gestion de projet',
        'Maintenance applicative',
        'Déploiement',
        'Gestion base de données',
        'Intégration API externe',
      ],
      features: [
        'Outils d\'aide à la logistique transport',
        'Gestion administrative',
        'Génération automatique de devis et factures',
        'Gestion documentaire',
        'Automatisation marketing',
        'Emails automatiques',
        'Newsletter',
        'Site vitrine externe',
      ],
    },
    {
      company: 'Intergate Logistic',
      role: 'Développeur Full-Stack en alternance',
      type: 'Alternance',
      period: 'Septembre 2022 - Août 2025',
      location: 'Évry, France',
      logo: '/logo/logo_logistic.png',
      description: 'Participation au développement d\'une plateforme métier complète en Laravel/PHP.',
      missions: [
        'Développement fonctionnalités métier',
        'Création interfaces web',
        'Gestion base de données',
        'Automatisation des processus internes',
      ],
    },
    {
      company: 'IDRIS',
      role: 'Développeur Front-End stagiaire',
      type: 'Stage',
      period: 'Mai 2022 - Juillet 2022',
      location: 'Paris, France',
      logo: '/logo/Logo-IDRIS.jpg',
      description: 'Développement du frontend d\'une application permettant la gestion des ressources de calcul et stockage pour les utilisateurs de l\'IDRIS.',
    },
  ]

  return (
    <section id="experience" ref={sectionRef} className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Expériences professionnelles
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card
                key={index}
                className={`transition-all duration-700 delay-${index * 100} hover:shadow-lg ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      {exp.logo && (
                        <img 
                          src={exp.logo} 
                          alt={exp.company} 
                          className="w-32 h-32 object-contain rounded-lg flex-shrink-0"
                        />
                      )}
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">{exp.role}</h3>
                        <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                          <Briefcase size={20} />
                          <span>{exp.company}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{exp.description}</p>

                  {exp.missions && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-foreground mb-2">Missions :</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {exp.missions.map((mission, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-primary mt-1">•</span>
                            <span>{mission}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.features && (
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Fonctionnalités développées :</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {exp.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-primary mt-1">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
