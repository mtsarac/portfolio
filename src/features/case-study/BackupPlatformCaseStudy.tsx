import type { ReactNode } from 'react'
import { useI18n } from '../../hooks/useI18n'
import { backupPlatformCaseStudy, type ArchitectureEdge } from './caseStudyData'
import { pathFor } from '../routing/siteRoutes'

function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split('`').map((part, index) =>
        index % 2 === 1 ? (
          <code
            key={index}
            className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-[0.9em] text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
          >
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  )
}

function ArchitectureDiagram({ edges, arrow, caption }: { edges: ArchitectureEdge[]; arrow: string; caption: string }) {
  return (
    <figure className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900">
      <figcaption className="sr-only">{caption}</figcaption>
      <ul role="list" className="space-y-2 font-mono text-xs">
        {edges.map((edge) => (
          <li key={`${edge.from}-${edge.to}`} className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-neutral-300 bg-white px-2 py-1 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
              {edge.from}
            </span>
            <span aria-hidden="true" className="text-neutral-400">
              →
            </span>
            <span className="sr-only">{arrow}</span>
            <span className="rounded border border-neutral-300 bg-white px-2 py-1 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
              {edge.to}
            </span>
            {edge.label && (
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400">({edge.label})</span>
            )}
          </li>
        ))}
      </ul>
    </figure>
  )
}

function CaseStudySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

export function BackupPlatformCaseStudy() {
  const { t, lang } = useI18n()
  const content = backupPlatformCaseStudy[lang]

  return (
    <article className="px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <a
          href={`${pathFor(lang, 'home')}#projects`}
          className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline dark:text-brand-light"
        >
          <span aria-hidden="true">←</span>
          {t('nav.projects')}
        </a>

        <header className="mt-8 border-b border-neutral-200 pb-8 dark:border-neutral-800">
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100">{content.title}</h1>
          <p className="mt-3 font-mono text-sm text-neutral-500 dark:text-neutral-400">{t('hero.subtitle')}</p>
        </header>

        <CaseStudySection title={content.problemTitle}>
          <p className="leading-relaxed text-neutral-700 dark:text-neutral-300">
            <RichText text={content.problem} />
          </p>
        </CaseStudySection>

        <CaseStudySection title={content.architectureTitle}>
          <ArchitectureDiagram edges={content.diagram} arrow={content.diagramArrow} caption={content.diagramCaption} />
          <p className="mt-4 leading-relaxed text-neutral-700 dark:text-neutral-300">
            <RichText text={content.architecture} />
          </p>
        </CaseStudySection>

        <CaseStudySection title={content.decisionsTitle}>
          <div className="space-y-8">
            {content.decisions.map((decision) => (
              <div key={decision.title}>
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">{decision.title}</h3>
                <p className="mt-2 leading-relaxed text-neutral-700 dark:text-neutral-300">
                  <RichText text={decision.body} />
                </p>
              </div>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection title={content.shippingTitle}>
          <p className="leading-relaxed text-neutral-700 dark:text-neutral-300">
            <RichText text={content.shipping} />
          </p>
        </CaseStudySection>
      </div>
    </article>
  )
}
