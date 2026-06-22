import { personalPhotos } from '../data/content'
import { useReveal } from '../useReveal'

export default function Personal() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="personal" className="bg-ink-900 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="reveal text-gold-light text-xs md:text-sm font-medium tracking-widest2 uppercase mb-4">
          Outside of Work
        </p>
        <h2 className="reveal font-display text-bone-100 text-3xl md:text-4xl mb-3 text-balance max-w-2xl">
          Golf, travel, and good company.
        </h2>
        <p className="reveal text-bone-400 max-w-xl mb-12 leading-relaxed">
          I think the best teams are made up of people who actually enjoy each other. This is a bit of who I am
          away from the job.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {personalPhotos.map((p) => (
            <div key={p.src} className="reveal relative overflow-hidden rounded-xl group aspect-square">
              <img
                src={p.src}
                alt={p.alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-3 left-3 text-bone-100 text-xs font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                {p.caption}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
