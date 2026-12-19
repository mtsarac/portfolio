import { useI18n } from '../../hooks/useI18n'
import { useLogger } from '../../hooks/useLogger'
import { otherLanguage, pathFor } from '../routing/siteRoutes'

export function LangToggle() {
  const { lang, page } = useI18n()
  const { logger } = useLogger()
  const next = otherLanguage(lang)

  const handleClick = () => {
    logger.logEvent('lang_toggle', { lang: next })
    localStorage.setItem('portfolio_lang', next)
  }

  return (
    <a
      href={pathFor(next, page)}
      onClick={handleClick}
      className="px-3 py-1.5 text-sm font-medium rounded-lg border border-neutral-300 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
      aria-label={lang === 'tr' ? 'EN - Switch to English' : 'TR - Türkçeye geç'}
    >
      <span className={lang === 'en' ? 'font-semibold text-neutral-900 underline underline-offset-4 dark:text-neutral-100' : 'text-neutral-500 dark:text-neutral-400'}>EN</span>
      {' / '}
      <span className={lang === 'tr' ? 'font-semibold text-neutral-900 underline underline-offset-4 dark:text-neutral-100' : 'text-neutral-500 dark:text-neutral-400'}>TR</span>
    </a>
  )
}
