import { experience } from '../data/content'
import { useReveal } from '../useReveal'

export default function Experience() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="experience" className="bg-bone-200 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="reveal text-gold-dark text-xs md:text-sm font-medium tracking-widest2 uppercase mb-4">
          Experience
        </p>
        <h2 className="reveal font-display text-ink-900 text-3xl md:text-4xl mb-14 text-balance max-w-2xl">
          Where I've put this into practice.
        </h2>

        <div className="space-y-10">
          {experience.map((job) => (
            <div
              key={job.org}
              className="reveal grid md:grid-cols-[1fr_2.2fr] gap-4 md:gap-10 pb-10 border-b border-ink-900/10 last:border-0"
            >
              <div>
                <h3 className="font-display text-ink-900 text-xl md:text-2xl">{job.org}</h3>
                <p className="text-gold-dark font-medium mt-1">{job.role}</p>
                {job.dates && <p className="text-ink-500 text-sm mt-1">{job.dates}</p>}
              </div>
              <ul className="space-y-3">
                {job.bullets.map((b) => (
                  <li key={b} className="text-ink-700 leading-relaxed pl-5 relative">
                    <span className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-gold" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
