import AboutCarousel from './AboutCarousel'
import { profile } from '../data/content'
import { asset } from '../lib/asset'
import { useReveal } from '../useReveal'

export default function About() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="about" className="bg-bone-100">
      <div ref={ref}>
        <div className="reveal relative h-[30vh] sm:h-[38vh] md:h-[46vh] max-h-[460px] w-full overflow-hidden">
          <img
            src={asset('/assets/Design/StLouisSkyline.jpg')}
            alt="St. Louis skyline"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900/15 via-transparent to-bone-100" />
        </div>

        <div className="mx-auto max-w-6xl px-6 md:px-10 pt-14 md:pt-20 pb-20 md:pb-28 grid md:grid-cols-[0.85fr_1.15fr] gap-12 md:gap-16 items-start">
          <AboutCarousel />

          <div>
            <p className="reveal text-gold-dark text-xs md:text-sm font-medium tracking-widest2 uppercase mb-4">
              About
            </p>
            <h2 className="reveal font-display text-ink-900 text-3xl md:text-4xl mb-6 text-balance">
              About Me
            </h2>
            <div className="space-y-5 max-w-xl">
              {profile.aboutNarrative.map((paragraph, i) => (
                <p key={i} className="reveal text-ink-700 text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
