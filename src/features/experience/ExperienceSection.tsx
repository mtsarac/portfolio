import { useI18n } from '../../hooks/useI18n'
import { Section } from '../../components/Section'
import { ExperienceTimelineItem } from './ExperienceTimelineItem'
import { experiences } from './experienceData'

export function ExperienceSection() {
  const { t } = useI18n()

  return (
    <Section id="experience" title={t('experience.title')}>
      <p className="max-w-2xl text-left text-sm leading-relaxed text-slate-600 dark:text-neutral-400">
        {t('experience.intro')}
      </p>
      <ol className="relative mt-8 border-l border-neutral-200 dark:border-neutral-800">
        {experiences.map((exp) => (
          <ExperienceTimelineItem key={exp.id} experience={exp} />
        ))}
      </ol>
    </Section>
  )
}
