export type ExperienceDocumentType = 'certificate' | 'reference' | 'other'

export interface ExperienceDocument {
  type: ExperienceDocumentType
  labelKey: string
  href: string
}

export interface ExperienceHighlight {
  titleKey: string
  descKey: string
  skills: string[]
}

export interface InternshipExperience {
  id: string
  companyKey: string
  departmentKey?: string
  programKey?: string
  periodKey: string
  locationKey?: string
  descriptionKey: string
  resultsKey: string
  highlights: ExperienceHighlight[]
  documents: ExperienceDocument[]
}

export const experiences: InternshipExperience[] = [
  {
    id: 'flap',
    companyKey: 'experience.flap.company',
    departmentKey: 'experience.flap.department',
    periodKey: 'experience.flap.period',
    locationKey: 'experience.flap.location',
    descriptionKey: 'experience.flap.description',
    resultsKey: 'experience.flap.results',
    highlights: [
      {
        titleKey: 'experience.flap.highlights.backup.title',
        descKey: 'experience.flap.highlights.backup.desc',
        skills: ['ASP.NET Core', 'PostgreSQL', 'Quartz.NET', 'SignalR', 'MSSQL', 'React', 'Docker'],
      },
      {
        titleKey: 'experience.flap.highlights.kaydetmail.title',
        descKey: 'experience.flap.highlights.kaydetmail.desc',
        skills: ['.NET 10', 'Flutter', 'PostgreSQL', 'IMAP/SMTP', 'SQLite'],
      },
      {
        titleKey: 'experience.flap.highlights.emutabakat.title',
        descKey: 'experience.flap.highlights.emutabakat.desc',
        skills: ['ASP.NET Core', 'React', 'Accessibility'],
      },
    ],
    documents: [],
  },
  {
    id: 'adm',
    companyKey: 'experience.adm.company',
    departmentKey: 'experience.adm.department',
    periodKey: 'experience.adm.period',
    locationKey: 'experience.adm.location',
    descriptionKey: 'experience.adm.description',
    resultsKey: 'experience.adm.results',
    highlights: [
      {
        titleKey: 'experience.adm.highlights.inventory.title',
        descKey: 'experience.adm.highlights.inventory.desc',
        skills: ['PostgreSQL', 'SQL', 'Database Design', 'ER Modeling'],
      },
      {
        titleKey: 'experience.adm.highlights.crm.title',
        descKey: 'experience.adm.highlights.crm.desc',
        skills: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Business Analysis'],
      },
      {
        titleKey: 'experience.adm.highlights.enterprise.title',
        descKey: 'experience.adm.highlights.enterprise.desc',
        skills: ['SAP ERP', 'Jira', 'Qlik', 'Enterprise IT'],
      },
      {
        titleKey: 'experience.adm.highlights.massguard.title',
        descKey: 'experience.adm.highlights.massguard.desc',
        skills: ['Machine Learning', 'Time Series', 'Anomaly Detection', 'React'],
      },
    ],
    documents: [
      {
        type: 'certificate',
        labelKey: 'experience.certificate',
        href: '/documents/internships/adm/internship-certificate.pdf',
      },
    ],
  },
]
