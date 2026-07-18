import { ArrowDown, LinkedinLogo, Envelope } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

export function Hero() {
  const handleScroll = (id: string) => {
    const element = document.querySelector(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="accueil" className="min-h-screen flex items-center justify-center px-6 pt-20 bg-gradient-to-br from-background via-background to-secondary">
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 order-2 md:order-1">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight leading-tight">
              William Lomet
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-primary">
              Ingénieur développeur Full-Stack
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Je développe des applications web modernes et des outils métiers sur mesure pour les entreprises et entrepreneurs. De la conception au déploiement, je réalise des solutions fiables, maintenables et adaptées aux besoins réels.
            </p>
            <p className="text-base text-muted-foreground">
              Expérience professionnelle en entreprise + réalisations freelance dans les domaines médical, commerce, automatisation et gestion d'entreprise.
            </p>
            <p className="text-sm font-medium text-foreground">
              Développement d'applications web sur mesure – Laravel, React, Django – Disponible en freelance 100% remote
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg">
                <Link to="/projets">Voir mes projets</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Me contacter</Link>
              </Button>
            </div>
            <div className="flex gap-4 pt-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <LinkedinLogo size={28} />
              </a>
              <a
                href="mailto:william.lomet.pro@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Envelope size={28} />
              </a>
            </div>
          </div>

          <div className="flex justify-center order-1 md:order-2">
            <Avatar className="w-64 h-64 md:w-80 md:h-80 border-4 border-primary shadow-2xl">
              <AvatarFallback className="text-6xl font-bold bg-gradient-to-br from-primary to-accent text-primary-foreground">
                WL
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        <div className="flex justify-center mt-16 animate-bounce">
          <button
            onClick={() => handleScroll('#a-propos')}
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowDown size={32} />
          </button>
        </div>
      </div>
    </section>
  )
}
