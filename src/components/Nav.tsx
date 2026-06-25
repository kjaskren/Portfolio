import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#my-work', label: 'My Work' },
  { href: '#personal', label: 'Personal' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-900/90 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
        <a href="#top" className="font-display text-lg md:text-xl text-bone-100 tracking-wide">
          Kevin Askren
        </a>

        <ul className="hidden md:flex items-center gap-9 text-sm font-medium text-bone-300">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative transition-colors hover:text-gold-light">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full border border-gold/60 px-5 py-2 text-sm font-medium text-gold-light transition-colors hover:bg-gold hover:text-ink-900"
        >
          Let's Talk
        </a>

        <button
          aria-label="Toggle menu"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`block h-px w-6 bg-bone-100 transition-transform ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
          <span className={`block h-px w-6 bg-bone-100 transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-6 bg-bone-100 transition-transform ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-ink-900 border-t border-ink-700">
          <ul className="flex flex-col px-6 py-4 gap-4 text-bone-200">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-1 text-base">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex mt-1 items-center rounded-full border border-gold/60 px-5 py-2 text-sm font-medium text-gold-light"
              >
                Let's Talk
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
