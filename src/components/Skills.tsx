import { useEffect, useRef, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Code, Database, Globe, Cpu } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'

export function Skills() {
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

  const skillCategories = [
    {
      icon: Code,
      title: 'Front-end',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Bootstrap', 'Responsive Design', 'Flutter'],
    },
    {
      icon: Cpu,
      title: 'Back-end',
      skills: ['PHP', 'Laravel', 'Python', 'Django', 'Flask', 'Node.js', 'API REST', 'Java'],
    },
    {
      icon: Database,
      title: 'Bases de données',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL'],
    },
    {
      icon: Globe,
      title: 'Déploiement & Outils',
      skills: ['Mise en production', 'Maintenance applicative', 'Gestion serveur', 'Déploiement applications web', 'C++', 'Automatisation'],
    },
  ]

  return (
    <section id="competences" ref={sectionRef} className="py-20 px-6 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Compétences techniques
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={index}
                className={`transition-all duration-700 delay-${index * 100} hover:shadow-lg hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <category.icon size={32} className="text-primary" />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="px-3 py-1 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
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
