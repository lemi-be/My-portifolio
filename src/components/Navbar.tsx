import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navigation } from '../data/navigation'
import { Button } from './Button'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[rgba(250,250,250,0.88)] backdrop-blur-xl">
      <div className="site-shell">
        <div className="flex items-center justify-between py-4 md:py-5">
          <a href="#" className="flex flex-col">
            <span className="font-heading text-lg font-semibold tracking-tight text-[var(--color-text)]">Lami Ofi</span>
            <span className="font-mono text-xs text-[var(--color-muted)]">Software Engineer + Cinematic Creator</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
            <Button href="#projects" className="!px-5 !py-3">
              View Work
            </Button>
          </nav>

          <button
            type="button"
            className="icon-button inline-flex md:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {isOpen ? (
          <div className="mobile-menu grid md:hidden">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="mobile-menu-link" onClick={() => setIsOpen(false)}>
                {item.label}
              </a>
            ))}
            <Button href="#projects" className="w-full">
              View Software Projects
            </Button>
          </div>
        ) : null}
      </div>
    </header>
  )
}
