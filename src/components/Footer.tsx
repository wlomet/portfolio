import { GithubLogo, LinkedinLogo, Envelope } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm">
              © 2026 William Lomet. Tous droits réservés.
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/in/william-lomet-7a05651b9/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinLogo size={24} />
            </a>
            <a
              href="https://github.com/wlomet"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <GithubLogo size={24} />
            </a>
            <Link
              to="/contact"
              className="hover:text-primary transition-colors"
              aria-label="Contact"
            >
              <Envelope size={24} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
