import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const [activeCard, setActiveCard] = useState<number | null>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return

    const ctx = gsap.context(() => {
      /* Headline line-by-line reveal */
      const headlineEls = el.querySelectorAll<HTMLElement>('[data-hero-line]')
      gsap.fromTo(
        headlineEls,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.09,
          ease: 'power3.out',
          delay: 0.1,
        },
      )

      /* Subtitle and other fade elements */
      gsap.fromTo(
        el.querySelectorAll('[data-hero-fade]'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.5 },
      )

      /* Cards entrance with stagger */
      gsap.fromTo(
        cards.current.filter(Boolean),
        { y: 60, opacity: 0, rotate: (i) => [-2, 4, -1, -5][i] ?? 0 },
        {
          y: 0,
          opacity: 1,
          rotate: (i) => [0, 3, 0, -4][i] ?? 0,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.3,
        },
      )

      /* Parallax on scroll */
      const cardSet = cards.current.filter(Boolean)
      if (cardSet.length > 0) {
        gsap.to(cardSet, {
          y: (i) => [-24, 18, -16, 22][i] ?? 0,
          rotate: (i) => [1, 5, -1, -6][i] ?? 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom+=300 top',
            scrub: 1.5,
          },
        })
      }
    }, el)

    return () => ctx.revert()
  }, [])

  /* Click-to-separate animation */
  const handleCardClick = (clickedIndex: number) => {
    const allCards = cards.current.filter(Boolean) as HTMLDivElement[]
    if (allCards.length === 0) return

    if (activeCard === clickedIndex) {
      // Already active — bring them back together
      allCards.forEach((card) => {
        gsap.to(card, {
          x: 0,
          y: 0,
          scale: 1,
          zIndex: 'auto',
          boxShadow: 'var(--shadow-soft)',
          duration: 0.7,
          ease: 'elastic.out(1, 0.6)',
        })
      })
      setActiveCard(null)
      return
    }

    // Separate: clicked card pops up, others spread outward
    allCards.forEach((card, i) => {
      if (i === clickedIndex) {
        // Clicked card: scale up + lift
        gsap.to(card, {
          scale: 1.12,
          y: -30,
          zIndex: 20,
          boxShadow: '0 30px 80px rgba(20, 18, 15, 0.25)',
          duration: 0.6,
          ease: 'back.out(1.7)',
        })
      } else {
        // Other cards: push away from clicked card
        const direction = i < clickedIndex ? -1 : 1
        const distance = Math.abs(i - clickedIndex)
        gsap.to(card, {
          x: direction * (40 + distance * 20),
          scale: 0.92,
          y: 10,
          zIndex: 1,
          boxShadow: '0 8px 20px rgba(20, 18, 15, 0.06)',
          duration: 0.6,
          ease: 'back.out(1.4)',
        })
      }
    })
    setActiveCard(clickedIndex)
  }

  return (
    <section
      ref={root}
      id="top"
      className="relative overflow-hidden bg-cream pt-[4.5rem]"
    >
      <div className="relative mx-auto max-w-[1400px] px-5 pb-0 pt-14 sm:px-8 lg:px-10 lg:pt-20">
        {/* Main Headline */}
        <h1 className="font-display max-w-[820px] text-[clamp(2.6rem,8.5vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.03em]">
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-line className="block">
              Get Hyped. Get
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-line className="block">
              Noticed. Get Results.
            </span>
          </span>
        </h1>

        {/* Subtitle */}
        <p
          data-hero-fade
          className="mt-6 max-w-[360px] text-[clamp(0.95rem,1.8vw,1.15rem)] leading-[1.4] text-ink/70"
        >
          Klaar met gokken op content
          <br />
          die niets oplevert?
        </p>
      </div>

      {/* Hero Cards Row — centered, overlapping */}
      <div className="mx-auto mt-8 max-w-[1400px] px-5 pb-10 sm:px-8 lg:mt-12 lg:px-10">
        <div className="hide-scrollbar relative flex justify-center gap-0 overflow-x-auto pb-4 lg:overflow-visible lg:pb-0" data-hero-fade>
          {/* Card 1: Blue - 10M+ */}
          <div
            ref={(node) => { cards.current[0] = node }}
            onClick={() => handleCardClick(0)}
            className="hero-card-float relative z-[4] flex min-w-[200px] cursor-pointer flex-col justify-between rounded-[24px] bg-blue-card p-5 text-ink shadow-[var(--shadow-soft)] transition-[filter] duration-300 hover:brightness-105 sm:min-w-[240px] lg:min-w-[280px]"
            style={{ height: 'clamp(260px, 30vw, 380px)' }}
          >
            <p className="font-display text-[clamp(2.8rem,5vw,4.2rem)] font-extrabold leading-none">
              10M+
            </p>
            <div className="border-t border-white/30 pt-3">
              <p className="text-[clamp(1.1rem,2vw,1.8rem)] font-semibold leading-tight tracking-tight">
                Organische views
              </p>
              <p className="mt-1 text-[0.78rem] text-ink/65">
                Groei door slimme content
              </p>
            </div>
          </div>

          {/* Card 2: Photo - taller, rotated */}
          <div
            ref={(node) => { cards.current[1] = node }}
            onClick={() => handleCardClick(1)}
            className="hero-card-float relative -ml-8 z-[3] rotate-[3deg] cursor-pointer overflow-hidden rounded-[24px] shadow-[var(--shadow-soft)] transition-[filter] duration-300 hover:brightness-105 sm:-ml-10 lg:-ml-14"
            style={{ height: 'clamp(270px, 32vw, 400px)', minWidth: 'clamp(200px, 22vw, 280px)', marginTop: '12px' }}
          >
            <img
              src="/images/case-roadtrip.png"
              alt="Content case"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Card 3: Green - 30+ */}
          <div
            ref={(node) => { cards.current[2] = node }}
            onClick={() => handleCardClick(2)}
            className="hero-card-float relative -ml-8 z-[2] flex min-w-[200px] cursor-pointer flex-col justify-between rounded-[24px] bg-green-card p-5 text-ink shadow-[var(--shadow-soft)] transition-[filter] duration-300 hover:brightness-105 sm:-ml-10 sm:min-w-[240px] lg:-ml-14 lg:min-w-[280px]"
            style={{ height: 'clamp(260px, 30vw, 380px)', marginTop: '-4px' }}
          >
            <p className="font-display text-[clamp(2.8rem,5vw,4.2rem)] font-extrabold leading-none">
              30+
            </p>
            <div className="border-t border-white/30 pt-3">
              <p className="text-[clamp(1.1rem,2vw,1.8rem)] font-semibold leading-tight tracking-tight">
                Merken geholpen
              </p>
              <p className="mt-1 text-[0.78rem] text-ink/65">
                Van start-up tot multinational
              </p>
            </div>
          </div>

          {/* Card 4: Photo - rotated opposite */}
          <div
            ref={(node) => { cards.current[3] = node }}
            onClick={() => handleCardClick(3)}
            className="hero-card-float relative -ml-8 z-[1] -rotate-[4deg] cursor-pointer overflow-hidden rounded-[24px] shadow-[var(--shadow-soft)] transition-[filter] duration-300 hover:brightness-105 sm:-ml-10 lg:-ml-14"
            style={{ height: 'clamp(270px, 32vw, 400px)', minWidth: 'clamp(200px, 22vw, 280px)', marginTop: '16px' }}
          >
            <img
              src="/images/case-petrol.png"
              alt="Content case"
              className="h-full w-full object-cover"
            />
            {/* Overlay text */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent p-4">
              <p className="font-display text-xs font-bold uppercase tracking-wider text-white/80">
                EIGENLIJK HEEFT
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
