import { useState, useEffect, useRef } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Envelope, MapPin, LinkedinLogo, GithubLogo, Copy, Check } from '@phosphor-icons/react'

export function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [copied, setCopied] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  const copyEmail = async () => {
    await navigator.clipboard.writeText('william.lomet.pro@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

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

  return (
    <section id="contact" ref={sectionRef} className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Contact
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Discutons de votre projet
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-12">
              Vous avez un projet web ou besoin d'un développeur Full-Stack ? Je suis disponible pour des missions freelance 100% remote.
            </p>

            <Card>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                    <Envelope size={32} className="text-primary flex-shrink-0" />
                    <div className="text-left flex-1">
                      <h4 className="font-semibold text-foreground mb-1">Email</h4>
                      <div className="flex items-center gap-2">
                        <a
                          href="mailto:william.lomet.pro@gmail.com"
                          className="text-muted-foreground hover:text-primary transition-colors text-lg"
                        >
                          william.lomet.pro@gmail.com
                        </a>
                        <button
                          onClick={copyEmail}
                          className="text-muted-foreground hover:text-primary transition-colors cursor-pointer p-1 rounded"
                          aria-label="Copier l'email"
                          title="Copier l'email"
                        >
                          {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                    <MapPin size={32} className="text-primary flex-shrink-0" />
                    <div className="text-left">
                      <h4 className="font-semibold text-foreground mb-1">Disponibilité</h4>
                      <p className="text-muted-foreground text-lg">
                        Missions freelance 100% remote
                      </p>
                    </div>
                  </div>

                  <div className="pt-6">
                    <p className="text-sm text-muted-foreground mb-4">Retrouvez-moi aussi sur</p>
                    <div className="flex justify-center gap-4">
                      <Button variant="outline" size="lg" asChild>
                        <a href="https://www.linkedin.com/in/william-lomet-7a05651b9/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                          <LinkedinLogo size={20} />
                          LinkedIn
                        </a>
                      </Button>
                      <Button variant="outline" size="lg" asChild>
                        <a href="https://github.com/wlomet" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                          <GithubLogo size={20} />
                          GitHub
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="pt-6">
                    <Button size="lg" asChild className="w-full md:w-auto">
                      <a href="mailto:william.lomet.pro@gmail.com">
                        <Envelope size={20} className="mr-2" />
                        M'envoyer un email
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
