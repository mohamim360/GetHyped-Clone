import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { expertises } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

const cardColors = [
  'bg-[#f5f0e8]',   // 01 - cream/warm gray
  'bg-[#f5e0f0]',   // 02 - pink/lavender
  'bg-[#d4f0e0]',   // 03 - green
  'bg-[#d4e4f7]',   // 04 - blue
]

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  useLayoutEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  return isMobile
}

export function ExpertisesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const isMobile = useIsMobile()

  useLayoutEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      /* Header reveal */
      gsap.fromTo(
        root.querySelectorAll('[data-exp-reveal]'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 75%',
          },
        },
      )

      /* Card entrance animation */
      gsap.fromTo(
        root.querySelectorAll('[data-exp-card]'),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.querySelector('[data-exp-cards]'),
            start: 'top 80%',
          },
        },
      )

      /* Sticky stacking cards — DESKTOP ONLY */
      if (!isMobile) {
        const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[]
        cards.forEach((card, i) => {
          ScrollTrigger.create({
            trigger: card,
            start: () => `top-=${i * 32} 100px`,
            endTrigger: root,
            end: 'bottom bottom',
            pin: true,
            pinSpacing: false,
          })

          if (i < cards.length - 1) {
            gsap.fromTo(
              card,
              { scale: 1 },
              {
                scale: 0.96 - i * 0.01,
                ease: 'none',
                scrollTrigger: {
                  trigger: cards[i + 1],
                  start: 'top bottom',
                  end: 'top 100px',
                  scrub: 0.5,
                },
              },
            )
          }
        })
      }
    }, root)

    return () => ctx.revert()
  }, [isMobile])

  return (
    <section ref={sectionRef} id="expertises" className="bg-cream pb-16 pt-8 sm:pt-12 md:pb-[20vh]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div data-exp-reveal className="mb-10 sm:mb-16">
          <p className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-ink/50">
            Expertises
          </p>
          <h2 className="font-display mt-2 max-w-[480px] text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.02] tracking-tight">
            Wat wij doen
          </h2>
        </div>
      </div>

      {/* Cards */}
      <div data-exp-cards className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {expertises.map((item, idx) => (
          <div
            key={item.id}
            data-exp-card
            ref={(el) => { cardsRef.current[idx] = el }}
            className={`mb-5 rounded-[20px] sm:rounded-[28px] ${cardColors[idx]} p-6 shadow-[0_4px_30px_rgba(20,18,15,0.08)] sm:p-8 md:p-12`}
            style={{ zIndex: idx + 1 }}
          >
            <div className="grid gap-5 md:grid-cols-[1fr_1fr] md:items-center md:gap-10 lg:gap-16">
              {/* Left: Text Content */}
              <div>
                <span className="font-display text-[0.78rem] font-semibold text-ink/30">
                  {item.index}
                </span>
                <h3 className="font-display mt-1.5 text-[clamp(1.4rem,3.5vw,2.6rem)] font-extrabold leading-[1.05] tracking-tight">
                  {item.title}
                </h3>
                <p className="font-display mt-1.5 text-[clamp(0.88rem,1.6vw,1.15rem)] font-semibold leading-tight text-ink/65">
                  {item.lead}
                </p>
                <p className="mt-3 max-w-[440px] text-[0.88rem] leading-[1.6] text-ink/55 sm:text-[0.92rem]">
                  {item.body}
                </p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-hover mt-5 inline-flex items-center gap-2 rounded-xl border border-ink/20 px-4 py-2 text-[0.82rem] font-semibold text-ink sm:px-5 sm:py-2.5 sm:text-[0.85rem]"
                >
                  {item.cta}
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-ink text-cream text-xs">
                    →
                  </span>
                </a>
              </div>

              {/* Right: Visual/Icon Area — hidden on mobile to save space */}
              <div className="hidden items-center justify-center md:flex">
                <div className="flex h-[200px] w-[200px] items-center justify-center rounded-3xl bg-white/50 text-[4rem] lg:h-[260px] lg:w-[260px]">
                  {item.icon}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
