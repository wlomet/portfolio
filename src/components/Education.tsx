import { useEffect, useRef, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, BookOpen, Calendar } from '@phosphor-icons/react'

export function Education() {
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

  const education = [
    {
      school: 'ENSIIE',
      degree: 'Formation ingénieur en alternance',
      field: 'Ingénierie informatique',
      period: '2022 - 2025',
      location: 'Évry-Courcouronnes, France',
      logo: '/logo/logo_ensiie.png',
      description: 'Ingénieur en informatique spécialisé en développement logiciel et architectures cloud. Formation complète allant de la conception système à la mise en production, avec maîtrise des méthodologies agiles, du CI/CD et des technologies modernes. Alternance permettant une expérience terrain directe en entreprise.',
    },
    {
      school: 'IUT Paris-Saclay',
      degree: 'DUT Informatique',
      field: 'Informatique',
      period: '2020 - 2022',
      location: 'Orsay, France',
      logo: '/logo/logo_orsay.png',
      description: 'Fondamentaux solides en développement avec maîtrise des langages clés (Java, SQL, Python) et des concepts fondamentaux (algorithmes, structures de données, bases de données relationnelles). Projets pratiques couvrant la conception, la programmation orientée objet et les systèmes informatiques.',
    },
  ]

  return (
    <section id="formation" ref={sectionRef} className="py-20 px-6 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Formation
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card
                key={index}
                className={`transition-all duration-700 delay-${index * 100} hover:shadow-lg ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      {edu.logo && (
                        <img 
                          src={edu.logo} 
                          alt={edu.school} 
                          className="w-32 h-32 object-contain rounded-lg flex-shrink-0"
                        />
                      )}
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-2">{edu.degree}</h3>
                        <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                          <BookOpen size={20} />
                          <span>{edu.school}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{edu.field}</p>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground">{edu.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
