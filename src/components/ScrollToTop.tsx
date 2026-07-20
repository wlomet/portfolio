import { Button } from '@/components/ui/button'
import { CaretUp } from '@phosphor-icons/react'

export function ScrollToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <Button
      onClick={scrollToTop}
      size="icon"
      className="fixed bottom-8 right-8 rounded-full shadow-lg hover:shadow-xl transition-all z-40 cursor-pointer"
      aria-label="Retour en haut"
    >
      <CaretUp size={24} />
    </Button>
  )
}
