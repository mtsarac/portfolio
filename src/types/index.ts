export type Language = 'tr' | 'en'

export type ThemeChoice = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

export interface Translations {
  nav: {
    about: string
    projects: string
    skills: string
    experience: string
    contact: string
  }
  experience: {
    title: string
    intro: string
    documents: string
    certificate: string
    more: string
    less: string
    adm: {
      company: string
      department: string
      period: string
      location: string
      description: string
      results: string[]
      highlights: {
        inventory: { title: string; desc: string }
        crm: { title: string; desc: string }
        enterprise: { title: string; desc: string }
        massguard: { title: string; desc: string }
      }
    }
    flap: {
      company: string
      department: string
      period: string
      location: string
      description: string
      results: string[]
      highlights: {
        backup: { title: string; desc: string }
        kaydetmail: { title: string; desc: string }
        emutabakat: { title: string; desc: string }
      }
    }
  }
  hero: {
    title: string
    subtitle: string
    cv: string
    description: string
    status: string
  }
  terminal: {
    commandLabel: string
    placeholder: string
    output: string
    help: {
      help: string
      whoami: string
      ls: string
      cat: string
      clear: string
    }
    error: {
      notFound: string
      hint: string
      noAccess: string
      noFile: string
      missingOperand: string
    }
  }
  about: {
    title: string
    education: string
    university: string
    department: string
    gpa: string
    graduated: string
    erasmus: string
    erasmusDesc: string
    coursework: string
    description: string
    interests: string
    fullstack: string
    devops: string
    linux: string
  }
  skills: {
    title: string
    languages: string
    backend: string
    frontendMobile: string
    tools: string
  }
  projects: {
    title: string
    caseStudy: string
    thesis: {
      label: string
      name: string
      desc: string
      destination: string
      cta: string
    }
    hobby: {
      label: string
      name: string
      desc: string
      destination: string
      cta: string
    }
    backup: {
      name: string
      desc: string
      destination: string
      cta: string
    }
    kaydetmail: {
      name: string
      desc: string
      destination: string
      cta: string
    }
    wanetra: {
      label: string
      name: string
      desc: string
      destination: string
      destinationWithRelease: string
      cta: string
    }
  }
  contact: {
    title: string
    instagram: string
    location: string
    openToWork: string
    intro: string
  }
  meta: {
    description: string
  }
  footer: {
    builtWith: string
  }
}

export interface LogEvent {
  type: 'pageview' | 'event'
  name: string
  data?: Record<string, unknown>
  timestamp: string
}

export interface SkillCategory {
  title: string
  items: string[]
}

