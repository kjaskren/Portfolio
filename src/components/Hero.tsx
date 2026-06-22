import { profile } from '../data/content'
import { asset } from '../lib/asset'
import { useReveal } from '../useReveal'

export default function Hero() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden bg-ink-900">
      {/* Background skyline, faded */}
      <div className="absolute inset-0">
        <img
          src={asset('/assets/Design/StLouisSkyline.jpg')}
          alt=""
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/85 to-ink-900/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/40 to-transparent" />
      </div>

      <div ref={ref} className="relative z-10 mx-auto max-w-6xl w-full px-6 md:px-10 pt-28 pb-16 grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <div>
          <p className="reveal text-gold-light font-medium tracking-widest2 uppercase text-xs md:text-sm mb-6">
            Sales &amp; Marketing — St. Louis, MO
          </p>
          <h1 className="reveal font-display text-bone-100 text-4xl sm:text-5xl md:text-6xl leading-[1.08] text-balance">
            Relationships come first. Results follow naturally.
          </h1>
          <p className="reveal mt-6 text-bone-300 text-lg md:text-xl max-w-xl leading-relaxed">
            {profile.tagline}
          </p>
          <div className="reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink-900 transition-transform hover:scale-[1.03] hover:bg-gold-light"
            >
              Download Resume
            </a>
            <a
              href="#work"
              className="inline-flex items-center rounded-full border border-bone-300/30 px-7 py-3.5 text-sm font-medium text-bone-100 transition-colors hover:border-gold/60 hover:text-gold-light"
            >
              See My Work
            </a>
          </div>
        </div>

        <div className="reveal relative mx-auto md:mx-0 w-56 md:w-full max-w-sm">
          <div className="absolute -inset-3 rounded-[2rem] border border-gold/30" />
          <img
            src={asset('/assets/Headshot.jpeg')}
            alt="Kevin Askren"
            className="relative rounded-[1.75rem] w-full aspect-[4/5] object-cover shadow-2xl shadow-black/50"
          />
          <div className="absolute -bottom-5 -left-5 md:-left-8 w-24 md:w-28 rounded-xl overflow-hidden border-2 border-ink-900 shadow-xl rotate-[-4deg]">
            <img src={asset('/assets/Personal/GradPic.jpeg')} alt="Ole Miss graduation" className="w-full aspect-square object-cover" />
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to learn more"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-bone-400 text-xs tracking-widest2 uppercase"
      >
        Scroll
        <span className="block h-8 w-px bg-gradient-to-b from-gold to-transparent" />
      </a>
    </section>
  )
}
