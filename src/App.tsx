import { useEffect } from 'react'
import { I18nProvider } from './features/i18n/I18nProvider'
import { ThemeProvider } from './features/theme/ThemeProvider'
import { LoggingProvider } from './features/logging/LoggingProvider'
import { Layout } from './components/Layout'
import ClickSpark from './components/ClickSpark'
import { HeroSection } from './features/hero/HeroSection'
import { AboutSection } from './features/about/AboutSection'
import { ExperienceSection } from './features/experience/ExperienceSection'
import { ProjectsSection } from './features/projects/ProjectsSection'
import { SkillsSection } from './features/skills/SkillsSection'
import { ContactSection } from './features/contact/ContactSection'
import { useLogger } from './hooks/useLogger'
import { useTheme } from './hooks/useTheme'
import { useScrollDepth } from './hooks/useScrollDepth'
import { useEngagementTime } from './hooks/useEngagementTime'
import { useHashRoute } from './hooks/useHashRoute'
import { BackupPlatformCaseStudy } from './features/case-study'

function AppContent() {
  const { logger } = useLogger()
  const { resolved } = useTheme()
  const hash = useHashRoute()
  const showingCaseStudy = hash === '#/case-study/backup-platform'

  useScrollDepth(logger)
  useEngagementTime(logger)

  useEffect(() => {
    if (showingCaseStudy) {
      window.scrollTo(0, 0)
      return
    }
    const target = hash.slice(1)
    if (!target) return

    let id: string
    try {
      id = decodeURIComponent(target)
    } catch {
      return
    }

    document.getElementById(id)?.scrollIntoView()
  }, [hash, showingCaseStudy])

  return (
    <ClickSpark
      sparkColor={resolved === 'dark' ? '#d4d4d4' : '#737373'}
      sparkSize={8}
      sparkRadius={20}
      sparkCount={10}
      duration={500}
    >
      <div className="relative">
        <Layout>
          {showingCaseStudy ? (
            <BackupPlatformCaseStudy />
          ) : (
            <>
              <HeroSection />
              <ProjectsSection />
              <ExperienceSection />
              <SkillsSection />
              <AboutSection />
              <ContactSection />
            </>
          )}
        </Layout>
      </div>
    </ClickSpark>
  )
}

function App() {
  return (
    <I18nProvider>
      <ThemeProvider>
        <LoggingProvider>
          <AppContent />
        </LoggingProvider>
      </ThemeProvider>
    </I18nProvider>
  )
}

export default App
