import { useEffect, useRef, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { GithubLogo, ArrowSquareOut, ArrowLeft, ArrowRight } from '@phosphor-icons/react'

type Project = {
  title: string
  description: string
  longDescription: string
  technologies: string[]
  category: string
  features: string[]
  demoUrl?: string
  githubUrl?: string
  images?: string[]
}

function ProjectCardImage({ title, images, hasLinks, showGradient = true }: { title: string; images: string[]; hasLinks: boolean; showGradient?: boolean }) {
  const total = images.length + (showGradient ? 1 : 0)
  const [current, setCurrent] = useState(0)
  const [isHovering, setIsHovering] = useState(false)

  const goNext = () => {
    setCurrent(prev => (prev + 1) % total)
  }

  const goPrev = () => {
    setCurrent(prev => (prev - 1 + total) % total)
  }

  useEffect(() => {
    if (total <= 1 || isHovering) return
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % total)
    }, 4000)
    return () => clearInterval(timer)
  }, [total, isHovering])

  return (
    <div
      className="h-48 relative overflow-hidden"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Gradient slide */}
      {showGradient && (
        <div
          className={`absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center transition-opacity duration-700 ${
            current === 0 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="text-6xl font-bold text-primary/20 group-hover:text-primary/30 transition-colors">
            {title.split(' ')[0][0]}
          </div>
        </div>
      )}
      {/* Image slides */}
      {images.map((img, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            current === (showGradient ? i + 1 : i) ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img src={img} alt={`${title} - aperçu ${i + 1}`} className="w-full h-full object-cover" />
        </div>
      ))}
      {/* Hover overlay for cards with links */}
      {hasLinks && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      )}
      
      {/* Navigation arrows */}
      {total > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); goPrev() }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-2 rounded transition-all"
            aria-label="Slide précédent"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); goNext() }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white p-2 rounded transition-all"
            aria-label="Slide suivant"
          >
            <ArrowRight size={20} />
          </button>
        </>
      )}

      {/* Dot indicators */}
      {total > 1 && (
        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1 z-10">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setCurrent(i) }}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                current === i ? 'bg-primary w-3' : 'bg-white/60 w-1.5'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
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
      technologies: ['React', 'Laravel', 'API REST', 'MySQL'],
      category: 'Applications web',
      features: [
        'Gestion de plusieurs types d\'utilisateurs',
        'Patients, Médecins, Administrateurs',
        'Gestion des disponibilités',
        'Création et modification de rendez-vous',
        'Gestion des profils utilisateurs',
        'Interface adaptée selon les rôles',
      ],
      images: [
        '/image_site/mediconnect/acceuil.png',
        '/image_site/mediconnect/login.png',
        '/image_site/mediconnect/dashboard_medecin.png',
        '/image_site/mediconnect/prise_rendez_vous.png',
      ],
    },
    {
      title: 'Agents IA et bots conversationnels intelligents',
      description: 'Création d\'agents IA pour conversation et question-réponse',
      longDescription: 'Développement d\'agents IA conversationnels et de bots intelligents pour répondre aux questions, automatiser les interactions et fournir une assistance personnalisée.',
      technologies: ['Python','Django', 'API IA',  'React', 'OpenAI', 'Gemini', 'MongoDB'],
      category: 'Automatisation',
      features: [
        'Agents conversationnels intelligents',
        'Système de question-réponse automatisé',
        'Compréhension du langage naturel',
        'Intégration API IA avancées (OpenAI, Gemini)',
        'Interface web interactive',
        'Personnalisation des réponses',
      ],
    },
    {
      title: 'Portfolio personnel – William Lomet',
      description: 'Site portfolio développeur Full-Stack',
      longDescription: 'Conception et développement d\'un site portfolio moderne présentant mes compétences, expériences, projets et services en tant que développeur Full-Stack freelance.',
      technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
      category: 'Sites vitrines',
      features: [
        'Présentation des compétences techniques',
        'Pages projets, expériences & services',
        'Design responsive & thème personnalisé',
        'Animations et transitions fluides',
        'Déployé en production',
      ],
      githubUrl: 'https://github.com/wlomet/portfolio',
      demoUrl: 'https://wlomet.fr',
      images: ['/image_site/portfolio/dashboard.png'],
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
      githubUrl: 'https://github.com/wlomet/music_discord',
      demoUrl: 'https://music.discord.wlomet.fr/',
      images: ['/image_site/music_discord/dashboard.png'],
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
        'Connexion avec l\'application comptable',
        'Préparation facturation électronique',
        'Exportation et importation de données',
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
                className="transition-all cursor-pointer"
              >
                {filter}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                style={{ transitionDelay: isVisible ? `${index * 150}ms` : '0ms' }}
                className={`transition-all duration-700 ${
                  project.githubUrl || project.demoUrl
                    ? 'hover:shadow-2xl hover:-translate-y-2 cursor-pointer group'
                    : ''
                } ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <ProjectCardImage
                  title={project.title}
                  images={project.images ?? []}
                  hasLinks={!!(project.githubUrl || project.demoUrl)}
                  showGradient={!['Portfolio personnel – William Lomet', 'Bot Discord musical connecté à YouTube'].includes(project.title)}
                />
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
                  {(project.githubUrl || project.demoUrl) && (
                    <div className="flex gap-2 pt-2 border-t">
                      {project.githubUrl && (
                        <Button variant="outline" size="sm" asChild onClick={(e) => e.stopPropagation()}>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                            <GithubLogo size={16} /> GitHub
                          </a>
                        </Button>
                      )}
                      {project.demoUrl && (
                        <Button size="sm" asChild onClick={(e) => e.stopPropagation()}>
                          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                            <ArrowSquareOut size={16} /> Voir le projet
                          </a>
                        </Button>
                      )}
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
