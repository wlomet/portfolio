import { useEffect, useRef, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

type Project = {
  title: string
  description: string
  longDescription: string
  technologies: string[]
  category: string
  features: string[]
}

export function FreelanceProjects() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeFilter, setActiveFilter] = useState('Tous')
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

  const projects: Project[] = [
    {
      title: 'Application de gestion de rendez-vous médicaux',
      description: 'Plateforme de prise de rendez-vous médicale',
      longDescription: 'Création d\'une plateforme web permettant la prise de rendez-vous entre patients, médecins, hôpitaux et cliniques.',
      technologies: ['React', 'Laravel', 'API REST', 'SQL'],
      category: 'Applications web',
      features: [
        'Gestion de plusieurs types d\'utilisateurs',
        'Patients, Médecins, Administrateurs',
        'Gestion des disponibilités',
        'Création et modification de rendez-vous',
        'Gestion des profils utilisateurs',
        'Interface adaptée selon les rôles',
      ],
    },
    {
      title: 'Agents IA et bots conversationnels intelligents',
      description: 'Création d\'agents IA pour conversation et question-réponse',
      longDescription: 'Développement d\'agents IA conversationnels et de bots intelligents pour répondre aux questions, automatiser les interactions et fournir une assistance personnalisée.',
      technologies: ['Python', 'API IA', 'NLP', 'Django', 'React'],
      category: 'Automatisation',
      features: [
        'Agents conversationnels intelligents',
        'Système de question-réponse automatisé',
        'Compréhension du langage naturel',
        'Intégration API IA avancées',
        'Interface web interactive',
        'Personnalisation des réponses',
      ],
    },
    {
      title: 'Site vitrine professionnel pour une boulangerie',
      description: 'Site vitrine moderne pour une boulangerie artisanale',
      longDescription: 'Création d\'un site vitrine moderne permettant de présenter une boulangerie artisanale et ses produits.',
      technologies: ['React', 'HTML', 'CSS', 'JavaScript'],
      category: 'Sites vitrines',
      features: [
        'Présentation de l\'entreprise',
        'Mise en avant des produits',
        'Design responsive',
        'Interface rapide et moderne',
        'Adaptation mobile',
      ],
    },
    {
      title: 'Bot Discord musical connecté à YouTube',
      description: 'Bot Discord pour lecture musicale',
      longDescription: 'Développement d\'un bot Discord permettant aux utilisateurs d\'écouter de la musique directement dans un salon vocal.',
      technologies: ['JavaScript', 'Node.js', 'API Discord', 'API YouTube'],
      category: 'Automatisation',
      features: [
        'Connexion à Discord',
        'Gestion des commandes utilisateurs',
        'Lecture audio depuis YouTube',
        'Gestion des salons vocaux',
        'Automatisation des interactions',
      ],
    },
    {
      title: 'Application intranet de facturation électronique',
      description: 'Application métier de facturation et gestion administrative',
      longDescription: 'Création d\'une application intranet permettant la gestion de la facturation et l\'intégration avec les processus comptables d\'une entreprise.',
      technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
      category: 'Applications métier',
      features: [
        'Génération de devis',
        'Génération de factures',
        'Gestion documentaire',
        'Connexion avec logique comptable',
        'Préparation facturation électronique',
      ],
    },
  ]

  const filters = ['Tous', 'Applications web', 'Sites vitrines', 'Automatisation', 'Applications métier']

  const filteredProjects = activeFilter === 'Tous'
    ? projects
    : projects.filter((project) => project.category === activeFilter)

  return (
    <section id="projets" ref={sectionRef} className="py-20 px-6 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Projets freelance & réalisations personnelles
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto mb-12">
            En parallèle de mon activité professionnelle, je développe des solutions web pour répondre à des besoins réels : plateformes métiers, sites vitrines, applications web et outils d'automatisation.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? 'default' : 'outline'}
                onClick={() => setActiveFilter(filter)}
                className="transition-all"
              >
                {filter}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                className={`transition-all duration-700 delay-${index * 100} hover:shadow-2xl hover:-translate-y-2 group ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 h-48 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="text-6xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
                    {project.title.split(' ')[0][0]}
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription>{project.longDescription}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-2">Technologies :</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground mb-2">Fonctionnalités principales :</h4>
                    <ul className="space-y-1">
                      {project.features.slice(0, 4).map((feature, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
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
