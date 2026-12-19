import { useState } from 'react'
import { FaLocationDot, FaRegFileLines } from 'react-icons/fa6'
import { useI18n } from '../../hooks/useI18n'
import { useLogger } from '../../hooks/useLogger'
import type { InternshipExperience } from './experienceData'

interface ExperienceTimelineItemProps {
  experience: InternshipExperience
}

export function ExperienceTimelineItem({ experience }: ExperienceTimelineItemProps) {
  const { t, tList, lang } = useI18n()
  const { logger } = useLogger()
  const [more, setMore] = useState(false)

  const handleDocClick = (documentType: string) => {
    logger.logEvent('experience_document_click', {
      experienceId: experience.id,
      documentType,
      lang,
    })
  }

  return (
    <li className="relative pb-14 pl-8 last:pb-0">
      <span
        className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-brand ring-4 ring-white dark:bg-brand-light dark:ring-neutral-950"
        aria-hidden="true"
      />
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-neutral-100">
          {t(experience.companyKey)}
        </h3>
        <span className="font-mono text-xs text-slate-500 dark:text-neutral-400">
          {t(experience.periodKey)}
        </span>
      </div>
      {experience.departmentKey && (
        <p className="mt-1 text-sm text-slate-600 dark:text-neutral-400">
          {t(experience.departmentKey)}
        </p>
      )}
      {experience.locationKey && (
        <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-neutral-400">
          <FaLocationDot className="shrink-0" size={12} aria-hidden="true" />
          {t(experience.locationKey)}
        </p>
      )}

      <ul role="list" className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">
        {tList(experience.resultsKey).map((result) => (
          <li key={result} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400 dark:bg-neutral-500" aria-hidden="true" />
            {result}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => setMore(!more)}
        aria-expanded={more}
        className="mt-3 text-xs font-medium text-slate-600 underline-offset-2 hover:underline dark:text-neutral-400"
      >
        {t(more ? 'experience.less' : 'experience.more')}
      </button>

      {more && (
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">
          {t(experience.descriptionKey)}
        </p>
      )}

      <div className="mt-5 space-y-5">
        {experience.highlights.map((item) => (
          <div key={item.titleKey}>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-neutral-100">
              {t(item.titleKey)}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-neutral-400">
              {t(item.descKey)}
            </p>
            {item.skills.length > 0 && (
              <ul role="list" className="mt-2 flex flex-wrap gap-1.5">
                {item.skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {experience.documents.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400">
            <FaRegFileLines size={11} aria-hidden="true" />
            {t('experience.documents')}
          </h4>
          {experience.documents.map((doc) => (
            <a
              key={doc.href}
              href={doc.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleDocClick(doc.type)}
              aria-label={`${t(doc.labelKey)} - PDF`}
              className="font-mono text-xs font-medium text-slate-600 underline-offset-2 hover:underline dark:text-neutral-400"
            >
              {t(doc.labelKey)} (PDF)
            </a>
          ))}
        </div>
      )}
    </li>
  )
}
