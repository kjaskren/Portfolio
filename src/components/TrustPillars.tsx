import { pillars } from '../data/content'
import { useReveal } from '../useReveal'

export default function TrustPillars() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section className="bg-ink-900 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="reveal text-gold-light text-xs md:text-sm font-medium tracking-widest2 uppercase mb-4">
          How I Work
        </p>
        <h2 className="reveal font-display text-bone-100 text-3xl md:text-4xl max-w-2xl text-balance">
          What working with me actually looks like.
        </h2>

        <div className="mt-14 grid md:grid-cols-3 gap-px bg-ink-700 rounded-2xl overflow-hidden border border-ink-700">
          {pillars.map((p) => (
            <div key={p.title} className="reveal bg-ink-800 p-8 md:p-9 flex flex-col gap-4">
              <h3 className="font-display text-gold-light text-xl">{p.title}</h3>
              <p className="text-bone-200 text-base leading-relaxed">{p.body}</p>
              <p className="text-bone-100 text-sm leading-relaxed mt-auto pt-4 border-t border-ink-700">
                {p.proof}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
