import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll('[data-story-reveal]'),
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
          },
        },
      )
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="bg-cream pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Large Statement */}
        <h2
          data-story-reveal
          className="font-display max-w-[880px] text-[clamp(1.8rem,5.5vw,3.8rem)] font-extrabold leading-[1.04] tracking-[-0.02em]"
        >
          Wij maken content die opvalt. Die blijft hangen. Die jouw doelgroep raakt en jouw merk in
          beweging brengt. Snel, krachtig en energiek.
        </h2>
      </div>

      {/* Image + Description Row */}
      <div className="mx-auto mt-10 grid max-w-[1400px] gap-8 px-5 sm:mt-12 sm:px-8 md:grid-cols-[200px_minmax(0,1fr)_48px] md:items-end lg:mt-16 lg:px-10">
        {/* Photo */}
        <div
          data-story-reveal
          className="h-[220px] w-[160px] overflow-hidden rounded-2xl sm:h-[260px] sm:w-[190px] md:translate-y-3"
        >
          <img
            src="/images/story-woman.png"
            alt="Content creator"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Description */}
        <div className="max-w-[580px]">
          <p
            data-story-reveal
            className="font-display text-[clamp(0.92rem,1.8vw,1.18rem)] font-medium leading-[1.5] text-ink/85"
          >
            We stoppen niet bij mooie plaatjes en vette beelden. We maken het meetbaar. Zo weet je
            precies wat werkt en wat niet. Nooit meer content zonder strategie. Nooit meer content
            zonder resultaat.
          </p>
          <a
            data-story-reveal
            href="#contact"
            className="btn-hover mt-5 inline-flex items-center gap-2 rounded-xl border border-ink/30 px-4 py-2 text-[0.85rem] font-semibold text-ink sm:mt-6 sm:gap-2.5 sm:px-5 sm:py-2.5 sm:text-[0.88rem]"
          >
            Leer ons kennen
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-cream text-sm">
              →
            </span>
          </a>
        </div>

        {/* Scroll Down Arrow */}
        <button
          data-story-reveal
          aria-label="Scroll down"
          className="btn-hover hidden h-10 w-10 place-items-center rounded-xl border border-ink/25 text-lg text-orange md:grid"
        >
          ↓
        </button>
      </div>
    </section>
  )
}
