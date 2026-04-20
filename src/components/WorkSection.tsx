import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { workCases } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll('[data-work-reveal]'),
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 75%',
          },
        },
      )

      /* Staggered card entrance */
      gsap.fromTo(
        root.querySelectorAll('[data-work-card]'),
        { y: 60, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root.querySelector('[data-work-grid]'),
            start: 'top 80%',
          },
        },
      )
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="bg-cream pb-20 pt-8 sm:pb-28 sm:pt-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14">
          <p
            data-work-reveal
            className="font-display text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-ink/50"
          >
            Work
          </p>
          <h2
            data-work-reveal
            className="font-display mt-2 max-w-[520px] text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold leading-[1.02] tracking-tight"
          >
            Content dat scoort.
          </h2>
          <p
            data-work-reveal
            className="mt-4 max-w-[560px] text-[clamp(0.92rem,1.6vw,1.08rem)] leading-[1.55] text-ink/65"
          >
            Wij vertellen jouw verhaal. Op een manier die écht past bij jouw doelgroep. Met
            creatieve content die werkt en het verschil maakt.
          </p>
          <a
            data-work-reveal
            href="https://www.gethyped.nl/work"
            target="_blank"
            rel="noreferrer"
            className="btn-hover mt-5 inline-flex items-center gap-2.5 rounded-xl border border-ink/25 px-5 py-2.5 text-[0.85rem] font-semibold text-ink"
          >
            Bekijk al ons werk
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-ink text-cream text-xs">
              →
            </span>
          </a>
        </div>

        {/* Work Cases - Staggered Grid */}
        <div data-work-grid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {workCases.map((work, idx) => (
            <a
              key={work.title}
              data-work-card
              href="https://www.gethyped.nl/work"
              target="_blank"
              rel="noreferrer"
              className={`work-card group relative block overflow-hidden rounded-[20px] sm:rounded-[24px] ${
                idx === 1 ? 'sm:mt-10 lg:mt-16' : idx === 2 ? 'sm:-mt-2 lg:mt-8' : ''
              }`}
              style={{ height: 'clamp(300px, 40vw, 520px)' }}
            >
              {/* Background Image */}
              <img
                src={work.image}
                alt={work.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />

              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t ${work.color} transition-opacity duration-500`}
              />

              {/* Bottom Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-7">
                {/* Client tag */}
                <span className="mb-2 inline-block w-fit rounded-full bg-white/15 px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-wider text-cream/90 backdrop-blur-sm">
                  {work.client}
                </span>
                <h3 className="font-display text-[1.3rem] font-bold leading-tight tracking-tight text-cream sm:text-[1.5rem] lg:text-[1.7rem]">
                  {work.title}
                </h3>
                {/* Hover arrow */}
                <div className="work-card-overlay mt-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream/20 text-cream backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
