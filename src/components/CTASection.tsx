import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { socialLinks } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll('[data-cta-reveal]'),
        { y: 35, opacity: 0 },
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
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" className="relative overflow-hidden bg-cream pt-16 sm:pt-28">
      {/* CTA Area */}
      <div className="relative mx-auto max-w-[1400px] px-5 text-center sm:px-8 lg:px-10">
        <h2
          data-cta-reveal
          className="font-display text-[clamp(2.8rem,7.5vw,5.8rem)] font-extrabold leading-[0.93] tracking-[-0.02em] text-balance"
        >
          Let's Get Hyped!
        </h2>

        <div
          data-cta-reveal
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-3"
        >
          {/* Mail Button */}
          <a
            href="mailto:info@gethyped.nl"
            className="btn-hover font-display inline-flex items-center gap-2.5 rounded-xl border border-ink/40 bg-cream px-5 py-3 text-[0.88rem] font-semibold text-ink"
          >
            Mail ons direct
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-cream text-sm">
              ✉
            </span>
          </a>

          {/* Get Results Button */}
          <a
            href="https://www.gethyped.nl/contact"
            target="_blank"
            rel="noreferrer"
            className="btn-hover font-display inline-flex items-center gap-2.5 rounded-xl border border-orange/70 bg-orange px-5 py-3 text-[0.88rem] font-semibold text-cream"
          >
            Get Results
            <span aria-hidden className="text-base">🔥</span>
          </a>
        </div>
      </div>

      {/* Footer Panel */}
      <div className="cta-panel relative mt-14 overflow-hidden rounded-t-[20px] bg-cream-dark sm:mt-28 sm:rounded-t-[28px]">
        {/* Rotating Badge - top right */}
        <div
          data-cta-reveal
          className="absolute -top-10 right-6 z-10 sm:right-12 md:right-16"
        >
          <div className="relative h-[100px] w-[100px] sm:h-[110px] sm:w-[110px]">
            {/* Spinning text ring */}
            <svg
              className="spin-slow absolute inset-0 h-full w-full"
              viewBox="0 0 110 110"
            >
              <defs>
                <path
                  id="circlePath"
                  d="M55,55 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
                />
              </defs>
              <text
                className="fill-ink text-[11px] font-bold uppercase tracking-[0.22em]"
                fontFamily="var(--font-display)"
              >
                <textPath href="#circlePath">
                  GET HYPED • GET NOTICED • GET RESULTS •{' '}
                </textPath>
              </text>
            </svg>
            {/* Center circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-hype font-display text-[1.3rem] font-black text-ink sm:h-[56px] sm:w-[56px]">
                GH
              </div>
            </div>
          </div>
        </div>

        {/* Large Logo Text */}
        <div className="pointer-events-none absolute -bottom-2 -left-1 select-none overflow-hidden sm:-bottom-4 sm:-left-3">
          <p className="font-display text-[3rem] font-black uppercase leading-none tracking-[-0.07em] text-ink/[0.06] sm:text-[5rem] md:text-[8rem] lg:text-[10rem]">
            <span className="relative">
              GET
              <span className="relative inline-block rounded-[6px] bg-ink/[0.06] px-[4px]">
                HYPED
              </span>
            </span>
          </p>
        </div>

        {/* Footer Content Grid */}
        <div className="relative mx-auto grid max-w-[1400px] gap-8 px-5 pb-8 pt-14 sm:gap-10 sm:px-8 sm:pt-20 md:grid-cols-[1fr_auto] lg:px-10">
          {/* Left Column */}
          <div className="self-end">
            {/* Nav Links */}
            <div className="flex flex-wrap gap-2">
              {['Expertises', 'Work', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="btn-hover rounded-full border border-ink/12 bg-white/70 px-4 py-1.5 text-[0.82rem] font-semibold text-ink/85 backdrop-blur-sm"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              <p className="text-[0.88rem] font-semibold text-ink/75">Follow us</p>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="btn-hover inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/70 text-[0.75rem] font-semibold text-ink/80 backdrop-blur-sm"
                >
                  {link.icon}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-2 text-[0.72rem] text-ink/45">
              <span>© 2025 Get Hyped</span>
              <a
                href="https://dylanbrouwer.design/"
                target="_blank"
                rel="noreferrer"
                className="link-underline"
              >
                © Design by Dylan
              </a>
            </div>
          </div>

          {/* Right Column - Contact Info */}
          <div className="justify-self-start text-left md:justify-self-end">
            {/* Contact */}
            <p className="text-[0.92rem] font-bold text-ink">Contact</p>
            <a
              href="mailto:info@gethyped.nl"
              className="link-underline mt-1 block text-[0.85rem] text-ink/70"
            >
              info@gethyped.nl
            </a>
            <a
              href="tel:+31615337496"
              className="link-underline mt-0.5 block text-[0.85rem] text-ink/70"
            >
              +31 6 1533 7496
            </a>

            {/* Address */}
            <p className="mt-5 text-[0.92rem] font-bold text-ink">Adres</p>
            <a
              href="https://www.google.nl/maps/dir//Beltrumsestraat+6,+7141+AL+Groenlo"
              target="_blank"
              rel="noreferrer"
              className="link-underline mt-1 block text-[0.85rem] text-ink/70"
            >
              Beltrumsestraat 6,
              <br />
              7141 AL Groenlo
            </a>

            {/* Privacy */}
            <a
              href="#"
              className="link-underline mt-5 block text-[0.78rem] text-ink/45"
            >
              Privacyvoorwaarden
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
