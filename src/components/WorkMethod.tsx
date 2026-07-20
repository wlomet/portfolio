import { useEffect, useRef, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Lightbulb, PencilLine, Code, Rocket } from '@phosphor-icons/react'

export function WorkMethod() {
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

  const steps = [
    {
      icon: Lightbulb,
      title: 'Analyse du besoin',
      description: 'Compréhension de vos objectifs et contraintes.',
    },
    {
      icon: PencilLine,
      title: 'Conception technique',
      description: 'Définition de l\'architecture et des technologies.',
    },
    {
      icon: Code,
      title: 'Développement',
      description: 'Réalisation de l\'application avec suivi régulier.',
    },
    {
      icon: Rocket,
      title: 'Mise en production et suivi',
      description: 'Déploiement et accompagnement post-livraison.',
    },
  ]

  return (
    <section ref={sectionRef} className="py-20 px-6 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Méthode de travail
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {steps.map((step, index) => (
              <Card
                key={index}
                className={`transition-all duration-700 delay-${index * 100} hover:shadow-lg hover:-translate-y-1 relative ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="absolute -top-4 -left-4 bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {index + 1}
                </div>
                <CardContent className="p-6 text-center pt-8 flex flex-col items-center">
                  <div className="h-14 flex items-center justify-center mb-3">
                    <step.icon size={48} className="text-primary" />
                  </div>
                  <div className="min-h-[3.5rem] flex items-center justify-center mb-3">
                    <h3 className="font-bold text-lg text-foreground">{step.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto">
            Je privilégie une communication claire, une approche autonome et des solutions simples, robustes et maintenables.
          </p>
        </div>
      </div>
    </section>
  )
}
