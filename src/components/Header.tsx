import { useEffect, useId, useRef, useState } from 'react'
import gsap from 'gsap'
import { navLinks } from '../data/content'

type HeaderProps = {
  menuOpen: boolean
  onMenuToggle: () => void
}

export function Header({ menuOpen, onMenuToggle }: HeaderProps) {
  const labelId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([])
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const hoverBgRef = useRef<HTMLDivElement>(null)

  /* Track scroll for navbar styling */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Lock body scroll when menu is open */
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      document.body.style.position = 'fixed'
      document.body.style.width = '100%'
      document.body.style.top = `-${window.scrollY}px`
    } else {
      const scrollY = document.body.style.top
      document.body.style.overflow = ''
      document.body.style.position = ''
      document.body.style.width = ''
      document.body.style.top = ''
      window.scrollTo(0, parseInt(scrollY || '0') * -1)
    }
    return () => {
      document.body.style.overflow = ''
      document.body.style.position = ''
      document.body.style.width = ''
      document.body.style.top = ''
    }
  }, [menuOpen])

  /* Mobile menu enter animation */
  useEffect(() => {
    const panel = panelRef.current
    if (!panel || !menuOpen) return

    const ctx = gsap.context(() => {
      gsap.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power3.out' })
      const items = linksRef.current.filter(Boolean)
      gsap.fromTo(
        items,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: 'power3.out', delay: 0.08 },
      )
    }, panel)

    return () => ctx.revert()
  }, [menuOpen])

  /* Nav link hover swoosh effect */
  const handleNavHover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const bg = hoverBgRef.current
    const nav = navRef.current
    if (!bg || !nav) return
    const linkRect = e.currentTarget.getBoundingClientRect()
    const navRect = nav.getBoundingClientRect()
    gsap.to(bg, {
      x: linkRect.left - navRect.left,
      width: linkRect.width,
      opacity: 1,
      duration: 0.35,
      ease: 'power3.out',
    })
  }

  const handleNavLeave = () => {
    const bg = hoverBgRef.current
    if (!bg) return
    gsap.to(bg, { opacity: 0, duration: 0.3, ease: 'power2.out' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/90 shadow-[0_1px_20px_rgba(20,18,15,0.06)] backdrop-blur-xl'
          : 'bg-transparent backdrop-blur-none'
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Logo */}
        <a
          href="#top"
          className="font-display relative z-[60] text-[1.9rem] font-black uppercase leading-none tracking-[-0.06em]"
          aria-label="Get Hyped - Home"
        >
          <span className="relative">
            GET
            <span className="relative inline-block rounded-[5px] bg-ink px-[3px] text-cream">
              HYPED
            </span>
          </span>
        </a>

        {/* Desktop Navigation Pill */}
        <nav
          ref={navRef}
          className="relative hidden items-center gap-0.5 rounded-full bg-white/80 px-1.5 py-1 shadow-[0_2px_12px_rgba(20,18,15,0.06)] backdrop-blur-sm md:flex"
          aria-label="Hoofdnavigatie"
          onMouseLeave={handleNavLeave}
        >
          <div
            ref={hoverBgRef}
            className="absolute top-1 h-[calc(100%-8px)] rounded-full bg-ink/[0.06] opacity-0"
            style={{ width: 0 }}
          />
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative z-10 rounded-full px-4 py-2 font-display text-[0.88rem] font-medium text-ink/85 transition-colors duration-200 hover:text-ink"
              onMouseEnter={handleNavHover}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="btn-hover font-display hidden items-center gap-2 rounded-full border border-hype/60 bg-hype px-5 py-2.5 text-[0.85rem] font-semibold text-ink md:inline-flex"
          >
            Get Results <span aria-hidden className="text-base">🔥</span>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full border border-ink/10 bg-cream md:hidden"
            aria-expanded={menuOpen}
            aria-controls={labelId}
            aria-label={menuOpen ? 'Menu sluiten' : 'Menu openen'}
            onClick={onMenuToggle}
          >
            <span
              className={`hamburger-line block h-[2px] w-5 rounded-full bg-ink ${menuOpen ? 'translate-y-[8px] rotate-45' : ''}`}
            />
            <span
              className={`hamburger-line block h-[2px] w-5 rounded-full bg-ink ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`hamburger-line block h-[2px] w-5 rounded-full bg-ink ${menuOpen ? '-translate-y-[8px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* ─── Mobile Full-screen Menu ─── */}
      <div
        id={labelId}
        ref={panelRef}
        className={`mobile-menu-overlay flex flex-col pt-[4.5rem] md:hidden ${
          menuOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
      >
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-8 pb-10 pt-8" aria-label="Mobiel menu">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              ref={(el) => { linksRef.current[i] = el }}
              href={link.href}
              className="font-display border-b border-ink/10 py-5 text-[2rem] font-semibold tracking-tight text-ink transition-colors hover:text-ink/70"
              onClick={onMenuToggle}
            >
              {link.label}
            </a>
          ))}
          <a
            ref={(el) => { linksRef.current[navLinks.length] = el }}
            href="tel:+31615337496"
            className="font-display mt-6 text-lg text-ink-muted"
            onClick={onMenuToggle}
          >
            +31 6 1533 7496
          </a>
          <a
            ref={(el) => { linksRef.current[navLinks.length + 1] = el }}
            href="#contact"
            className="btn-hover font-display mt-8 inline-flex w-fit rounded-full bg-hype px-8 py-4 text-base font-semibold text-ink"
            onClick={onMenuToggle}
          >
            Get Hyped — Neem contact op
          </a>
        </nav>
      </div>
    </header>
  )
}
