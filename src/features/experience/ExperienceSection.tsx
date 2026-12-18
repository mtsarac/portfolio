import { useI18n } from '../../hooks/useI18n'
import { Section } from '../../components/Section'
import { ExperienceCard } from './ExperienceCard'
import { experiences } from './experienceData'

export function ExperienceSection() {
  const { t } = useI18n()

  return (
    <Section id="experience" title={t('experience.title')} align="left" width="wide">
      <div className="space-y-6">
        <p className="max-w-2xl text-left text-sm leading-relaxed text-slate-600 dark:text-neutral-400">
          {t('experience.intro')}
        </p>
        <div className="space-y-6">
          {experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </div>
      </div>
    </Section>
  )
}
