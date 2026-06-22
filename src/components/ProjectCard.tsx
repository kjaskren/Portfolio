import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import type { ProjectCaseStudy } from '../data/content'

export default function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="reveal rounded-2xl border border-ink-900/10 bg-bone-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="grid md:grid-cols-[1fr_1.6fr]">
        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[220px] bg-bone-300">
          <img
            src={project.thumbnail}
            alt={project.client}
            className={`absolute inset-0 h-full w-full ${
              project.thumbnailFit === 'contain' ? 'object-contain p-6' : 'object-cover'
            }`}
          />
          {project.thumbnailFit !== 'contain' && (
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 via-transparent to-transparent" />
          )}
          <span
            className={`absolute bottom-3 left-4 text-xs font-medium tracking-widest2 uppercase ${
              project.thumbnailFit === 'contain' ? 'text-ink-600' : 'text-bone-100'
            }`}
          >
            {project.org}
          </span>
        </div>

        <div className="p-6 md:p-8 flex flex-col">
          <h3 className="font-display text-ink-900 text-2xl">{project.client}</h3>
          <p className="text-gold-dark font-medium text-sm mt-1">{project.role}</p>
          <p className="text-ink-700 leading-relaxed mt-4">{project.overview}</p>

          <div className="flex flex-wrap gap-2 mt-5">
            {project.skills.map((s) => (
              <span key={s} className="text-xs rounded-full bg-bone-300 text-ink-600 px-3 py-1">
                {s}
              </span>
            ))}
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-900 group w-fit"
          >
            {open ? 'Hide Case Study' : 'View Case Study'}
            <span className={`transition-transform text-gold-dark ${open ? 'rotate-180' : ''}`}>↓</span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-ink-900/10 p-6 md:p-8 grid md:grid-cols-2 gap-8 bg-bone-200">
              <div>
                <h4 className="font-display text-ink-900 text-lg mb-2">The Challenge</h4>
                <p className="text-ink-700 leading-relaxed text-sm">{project.challenge}</p>

                <h4 className="font-display text-ink-900 text-lg mb-2 mt-6">My Contribution</h4>
                <ul className="space-y-2">
                  {project.contribution.map((c) => (
                    <li key={c} className="text-ink-700 text-sm leading-relaxed pl-4 relative">
                      <span className="absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full bg-gold" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {project.teamContribution && (
                  <>
                    <h4 className="font-display text-ink-900 text-lg mb-2">Team Contribution</h4>
                    <p className="text-ink-700 leading-relaxed text-sm">{project.teamContribution}</p>
                  </>
                )}

                <h4 className="font-display text-ink-900 text-lg mb-2 mt-6">Outcome</h4>
                <p className="text-ink-700 leading-relaxed text-sm">{project.outcome}</p>

                {project.document && (
                  <a
                    href={project.document.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-gold-dark hover:text-ink-900 transition-colors"
                  >
                    {project.document.label} →
                  </a>
                )}
              </div>

              {project.gallery && (
                <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
                  {project.gallery.map((g) => (
                    <img
                      key={g.src}
                      src={g.src}
                      alt={g.alt}
                      className="rounded-lg object-cover aspect-square w-full"
                    />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
