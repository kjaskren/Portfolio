import { profile } from '../data/content'
import { useReveal } from '../useReveal'

export default function Contact() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <section id="contact" className="bg-bone-100 py-20 md:py-32">
      <div ref={ref} className="mx-auto max-w-4xl px-6 md:px-10 text-center">
        <p className="reveal text-gold-dark text-xs md:text-sm font-medium tracking-widest2 uppercase mb-4">
          Let's Connect
        </p>
        <h2 className="reveal font-display text-ink-900 text-3xl md:text-5xl text-balance">
          Let's talk about how I can help your team.
        </h2>
        <p className="reveal text-ink-600 max-w-lg mx-auto mt-5 leading-relaxed">
          Whether it's a role, a project, or just a conversation — I'd genuinely like to hear from you.
        </p>

        <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center rounded-full bg-ink-900 px-7 py-3.5 text-sm font-semibold text-bone-100 transition-transform hover:scale-[1.03]"
          >
            {profile.email}
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-ink-900/20 px-7 py-3.5 text-sm font-medium text-ink-800 transition-colors hover:border-gold-dark hover:text-gold-dark"
          >
            Download Resume
          </a>
        </div>

        <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-ink-600">
          <a href={`tel:${profile.phone}`} className="hover:text-gold-dark transition-colors">
            {profile.phone}
          </a>
          <span className="text-ink-300">·</span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold-dark transition-colors"
          >
            LinkedIn
          </a>
          <span className="text-ink-300">·</span>
          <span>{profile.location}</span>
        </div>
      </div>

      <footer className="mt-24 pt-8 border-t border-ink-900/10 text-center text-xs text-ink-400">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  )
}
