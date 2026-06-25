import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { asset } from '../lib/asset'
import { useReveal } from '../useReveal'

const artifacts = [
  {
    client: 'Vox Press',
    title: 'Brand Kit',
    type: 'pdf' as const,
    src: asset('/assets/Projects/VoxPress/Vox Brand Kit.pdf'),
    label: 'Vox Press Brand Kit',
    description: 'A brand kit developed to give Vox Press a cohesive visual identity — covering typography, color, and design direction.',
  },
  {
    client: 'Mighty Roots',
    title: 'Brand Kit',
    type: 'pdf' as const,
    src: asset('/assets/Projects/MightyRoots/MightyRootsBrandKit.pdf'),
    label: 'Mighty Roots Brand Kit',
    description: 'A brand kit built to establish a consistent visual language for Mighty Roots Music Festival as it targets a younger audience.',
  },
  {
    client: 'Vox Press',
    title: 'Website Redesign',
    type: 'link' as const,
    href: 'https://kjaskren.github.io/VoxPressInc/',
    description: "A full website redesign built out as a live site — designed to better support Vox Press's goals around awareness, book sales, and reaching new readers.",
    preview: asset('/assets/Projects/VoxPress/WebsiteScreenShot.png'),
  },
  {
    client: 'Mighty Roots',
    title: 'Website Redesign',
    type: 'video' as const,
    src: asset('/assets/Projects/MightyRoots/Mighty%20Roots%20Website%20Video.mp4'),
    label: 'Mighty Roots Website Redesign',
    description: "A walkthrough of the Mighty Roots website redesign concept, built to improve the festival's online presence and appeal to younger audiences.",
  },
]

type PdfArtifact = { client: string; title: string; type: 'pdf'; src: string; label: string; description: string }
type LinkArtifact = { client: string; title: string; type: 'link'; href: string; description: string; preview?: string }

function PDFModal({ artifact, onClose }: { artifact: PdfArtifact; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink-900/80 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-bone-100 rounded-2xl overflow-hidden w-full max-w-5xl flex flex-col shadow-2xl"
        style={{ height: '90vh' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink-900/10 shrink-0">
          <div>
            <span className="text-xs font-medium tracking-widest2 uppercase text-gold-dark">
              {artifact.client}
            </span>
            <h3 className="font-display text-ink-900 text-xl mt-0.5">{artifact.title}</h3>
          </div>
          <button
            onClick={onClose}
            className="text-ink-500 hover:text-ink-900 transition-colors text-2xl leading-none ml-4"
            aria-label="Close preview"
          >
            ×
          </button>
        </div>
        <iframe
          src={artifact.src}
          title={artifact.label}
          className="flex-1 w-full"
        />
      </motion.div>
    </motion.div>
  )
}

export default function MyWork() {
  const ref = useReveal<HTMLDivElement>()
  const [openPdf, setOpenPdf] = useState<PdfArtifact | null>(null)

  return (
    <section id="my-work" className="bg-bone-200 py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="reveal text-gold-dark text-xs md:text-sm font-medium tracking-widest2 uppercase mb-4">
          My Work
        </p>
        <h2 className="reveal font-display text-ink-900 text-3xl md:text-4xl mb-4 text-balance max-w-2xl">
          The pieces I personally built.
        </h2>
        <p className="reveal text-ink-600 max-w-xl mb-14 leading-relaxed">
          Separate from the team's final deliverables — these are the assets I created individually for each client.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {artifacts.map((artifact) => (
            <div
              key={`${artifact.client}-${artifact.title}`}
              className="reveal flex flex-col rounded-2xl border border-ink-900/10 bg-bone-100 overflow-hidden shadow-sm"
            >
              <div className="px-6 pt-6 pb-4 border-b border-ink-900/10">
                <span className="text-xs font-medium tracking-widest2 uppercase text-gold-dark">
                  {artifact.client}
                </span>
                <h3 className="font-display text-ink-900 text-xl mt-1">{artifact.title}</h3>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-ink-700 leading-relaxed text-sm flex-1">{artifact.description}</p>

                {artifact.type === 'pdf' && (
                  <button
                    onClick={() => {
                      if (window.innerWidth < 768 || /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
                        window.open(artifact.src, '_blank', 'noopener,noreferrer')
                      } else {
                        setOpenPdf(artifact)
                      }
                    }}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark hover:text-ink-900 transition-colors w-fit"
                  >
                    Preview Brand Kit →
                  </button>
                )}

                {artifact.type === 'link' && (
                  <a
                    href={artifact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark hover:text-ink-900 transition-colors w-fit"
                  >
                    View Live Site →
                  </a>
                )}
              </div>

              {artifact.type === 'link' && artifact.preview && (
                <a
                  href={artifact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-t border-ink-900/10 overflow-hidden"
                >
                  <img
                    src={artifact.preview}
                    alt="Vox Press website redesign preview"
                    className="w-full object-cover object-top max-h-64 hover:scale-[1.02] transition-transform duration-500"
                  />
                </a>
              )}

              {artifact.type === 'video' && (
                <video
                  src={artifact.src}
                  controls
                  preload="metadata"
                  className="w-full border-t border-ink-900/10"
                  aria-label={artifact.label}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openPdf && (
          <PDFModal artifact={openPdf} onClose={() => setOpenPdf(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
