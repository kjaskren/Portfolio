import { projects } from '../data/content'
import { useReveal } from '../useReveal'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="work" className="bg-bone-100 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="reveal text-gold-dark text-xs md:text-sm font-medium tracking-widest2 uppercase mb-4">
          Selected Work
        </p>
        <h2 className="reveal font-display text-ink-900 text-3xl md:text-4xl mb-4 text-balance max-w-2xl">
          Real clients. Real problems. Real outcomes.
        </h2>
        <p className="reveal text-ink-600 max-w-xl mb-14 leading-relaxed">
          A look at the work itself — what the problem was, what I personally contributed, and what came out of it.
        </p>

        <div className="space-y-8">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
