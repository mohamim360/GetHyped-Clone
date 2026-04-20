import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { brands } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export function BrandsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll('[data-brand-reveal]'),
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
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

  /* Duplicate brands for seamless marquee loop */
  const marqueeItems = [...brands, ...brands, ...brands]

  return (
    <section ref={sectionRef} id="brands" className="bg-cream py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <h2
          data-brand-reveal
          className="font-display max-w-[340px] text-[clamp(2.4rem,5.5vw,4.2rem)] font-extrabold leading-[0.97] tracking-tight"
        >
          These brands got hyped.
        </h2>
      </div>

      {/* Marquee Ticker */}
      <div data-brand-reveal className="mt-8 lg:mt-10">
        <div className="marquee-track">
          {marqueeItems.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="brand-card mx-1.5 flex h-[130px] min-w-[200px] items-center justify-center rounded-xl border border-ink/8 bg-white/40 sm:mx-2 sm:h-[160px] sm:min-w-[240px] sm:rounded-2xl lg:h-[185px] lg:min-w-[280px]"
            >
              <p
                className="font-display whitespace-pre-line text-center text-[1.2rem] font-extrabold leading-[1.1] tracking-tight sm:text-[1.6rem] lg:text-[1.9rem]"
                style={{ color: brand.color }}
              >
                {brand.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
