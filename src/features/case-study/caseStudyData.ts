import type { Language } from '../../types'

export interface CaseStudyDecision {
  title: string
  body: string
}

export interface CaseStudyContent {
  title: string
  problemTitle: string
  problem: string
  architectureTitle: string
  architecture: string
  decisionsTitle: string
  decisions: CaseStudyDecision[]
  shippingTitle: string
  shipping: string
}

export interface ArchitectureEdge {
  from: string
  to: string
  label?: string
}

export const architectureFlow: ArchitectureEdge[] = [
  { from: 'Browser', to: 'nginx or Traefik' },
  { from: 'nginx or Traefik', to: 'Frontend' },
  { from: 'nginx or Traefik', to: 'API and scheduler' },
  { from: 'API and scheduler', to: 'PostgreSQL' },
  { from: 'Windows / Linux agent', to: 'API and scheduler', label: 'HTTPS with client certificate' },
  { from: 'Windows / Linux agent', to: 'Files, PostgreSQL, SQL Server' },
  { from: 'Windows / Linux agent', to: 'Local, central, SFTP, Google Drive, SMB, object storage' },
]

export const backupPlatformCaseStudy: Record<Language, CaseStudyContent> = {
  en: {
    title: 'Backup Platform: case study',
    problemTitle: 'Problem',
    problem:
      'Backup Platform is a backup system for files, PostgreSQL and Microsoft SQL Server in which a central API schedules and tracks the work and an agent on each Windows or Linux computer executes it (README.md). The API coordinates jobs, identities, storage connections and audit records, while agents connect outward to the API and report their capabilities (README.md). A tenant chooses the destinations for its copies, and the platform keeps them encrypted there and restores them on demand (README.md). The system separates a `UserAdmin`, who operates inside a tenant, from a `PlatformAdmin` with platform-wide administrative access, and tenant isolation and platform access are audited (README.md).',
    architectureTitle: 'Architecture',
    architecture:
      'The browser reaches the frontend and the API through nginx or Traefik, and the API and scheduler keep their state in PostgreSQL (README.md). Agents connect outward to the API over HTTPS with an agent client certificate, discover sources on their host, and execute backups and restores (README.md). Storage execution differs by provider, so not every payload bypasses the API: central storage lives on the API host, while agents reach local volumes, SFTP, Google Drive, object storage and SMB (README.md). The API must trust only the configured proxy and validate forwarded client certificates (README.md).',
    decisionsTitle: 'Key decisions',
    decisions: [
      {
        title: 'Tenant isolation in the application, with a separate platform context',
        body: "Tenant data is reached through `PlatformDbContext` bound to the request's `ITenantContext`, with global query filters and a write guard, while platform-wide work uses a distinct unfiltered `PlatformOperationsDbContext` (docs/adr/0003-tenant-and-platform-operations-contexts.md). The team chose application-level isolation over PostgreSQL row-level security so the boundary stays visible in code review and architecture tests, and an architecture test pins the files that may name the unfiltered type, making any use from tenant code a reviewed exception (docs/adr/0003-tenant-and-platform-operations-contexts.md). Tenant requests use the filtered context and platform work uses the separate unfiltered one (docs/adr/0003-tenant-and-platform-operations-contexts.md).",
      },
      {
        title: 'The backend owns the API contract',
        body: 'The API host generates the OpenAPI document at build time and commits it, and frontend API types are generated from that document; CI fails when either the committed document or the generated types are out of date (docs/adr/0007-openapi-contract-generated-from-the-backend.md). The reason is that a backend change not reflected in the contract then breaks CI instead of production, and the handwritten API types are deleted as features move to the generated ones (docs/adr/0007-openapi-contract-generated-from-the-backend.md).',
      },
      {
        title: "The file picker never leaves the agent's allowed roots",
        body: "The job wizard browses the agent's configured roots lazily instead of accepting a typed source reference, and the customer selects folders and files by name, type and size (docs/adr/0009-file-source-picker-browses-allowed-roots.md). Absolute paths never travel to the server or the customer, the server rejects path traversal and the agent rejects it again because the agent stays the security boundary: nothing outside a configured root is listed or backed up, and a symbolic link is shown but never entered (docs/adr/0009-file-source-picker-browses-allowed-roots.md). An invalid `FileSources` entry is logged and skipped at startup so valid sources and database backups keep running (docs/adr/0009-file-source-picker-browses-allowed-roots.md).",
      },
    ],
    shippingTitle: 'Testing and shipping',
    shipping:
      'Pull request CI runs only fast checks so feedback stays short, while containerized integration suites run locally through `scripts/integration/run-integration.sh` and nightly on `main` (docs/adr/0006-short-pr-ci-and-local-nightly-integration.md, README.md). The developer records the integration command and its result in the pull request, and Playwright browser tests remain manual (README.md). The API entrypoint applies migrations before starting, deployment uses Docker Compose with nginx or Traefik in front, and agents enroll with mTLS and receive signed updates (README.md). The interface supports Turkish and English (README.md).',
  },
  tr: {
    title: 'Backup Platform: vaka çalışması',
    problemTitle: 'Problem',
    problem:
      "Backup Platform, dosya, PostgreSQL ve Microsoft SQL Server için yedekleme yapan bir sistemdir; merkezi API işleri planlar ve takip eder, her Windows veya Linux bilgisayarındaki agent ise işi yürütür (README.md). API görevleri, kimlikleri, depolama bağlantılarını ve denetim kayıtlarını koordine eder; agent'lar API'ye dışarı doğru bağlanır ve yeteneklerini bildirir (README.md). Kiracı, kopyalarının gideceği hedefleri seçer; platform kopyaları bu hedeflerde şifreli tutar ve talep üzerine geri yükler (README.md). Sistem, kiracı içinde çalışan `UserAdmin` ile platform genelinde yönetici erişimi olan `PlatformAdmin`i ayırır; kiracı izolasyonu ve platform erişimi denetlenir (README.md).",
    architectureTitle: 'Mimari',
    architecture:
      "Tarayıcı, nginx veya Traefik üzerinden frontend'e ve API'ye ulaşır; API ve scheduler durumunu PostgreSQL'de tutar (README.md). Agent'lar API'ye HTTPS ile agent istemci sertifikası kullanarak dışarı doğru bağlanır, kendi makinelerindeki kaynakları keşfeder ve yedekleme ile geri yüklemeyi yürütür (README.md). Depolama yürütmesi sağlayıcıya göre değişir, bu yüzden her veri API'yi atlamaz: merkezi depolama API sunucusunda yaşar, agent'lar ise yerel disk birimlerine, SFTP'ye, Google Drive'a, nesne depolamaya ve SMB'ye erişir (README.md). API yalnızca yapılandırılmış proxy'ye güvenmeli ve iletilen istemci sertifikalarını doğrulamalıdır (README.md).",
    decisionsTitle: 'Temel kararlar',
    decisions: [
      {
        title: 'Uygulama katmanında kiracı izolasyonu ve ayrı platform bağlamı',
        body: "Kiracı verisine, isteğin `ITenantContext`ine bağlanan `PlatformDbContext` üzerinden, global sorgu filtreleri ve bir yazma korumasıyla ulaşılır; platform geneli işler ise ayrı ve filtresiz bir `PlatformOperationsDbContext` kullanır (docs/adr/0003-tenant-and-platform-operations-contexts.md). Ekip, PostgreSQL satır düzeyi güvenliği yerine uygulama katmanında izolasyonu seçti; böylece sınır kod incelemesinde ve mimari testlerde görünür kalır, filtresiz tipi adlandırabilecek dosyalar bir mimari testle sabitlenir ve kiracı kodundan her kullanım incelenmiş bir istisna olur (docs/adr/0003-tenant-and-platform-operations-contexts.md). Kiracı istekleri filtrelenmiş bağlamı, platform işleri ise ayrı filtresiz bağlamı kullanır (docs/adr/0003-tenant-and-platform-operations-contexts.md).",
      },
      {
        title: 'API sözleşmesinin sahibi backend',
        body: 'API sunucusu OpenAPI belgesini derleme sırasında üretir ve belgeyi repoya işler; frontend API tipleri bu belgeden üretilir ve işlenmiş belge ya da üretilen tipler güncel değilse CI başarısız olur (docs/adr/0007-openapi-contract-generated-from-the-backend.md). Bunun nedeni, sözleşmeye yansımayan bir backend değişikliğinin üretim yerine CI\'da kırılmasıdır; özellikler üretilen tiplere taşındıkça elle yazılmış API tipleri silinir (docs/adr/0007-openapi-contract-generated-from-the-backend.md).',
      },
      {
        title: "Dosya seçici agent'ın izin verilen köklerinin dışına çıkmaz",
        body: "İş sihirbazı, elle yazılmış bir kaynak referansı kabul etmek yerine agent'ın yapılandırılmış köklerini tembelce tarar; müşteri klasörleri ve dosyaları ad, tür ve boyutla seçer (docs/adr/0009-file-source-picker-browses-allowed-roots.md). Mutlak yollar sunucuya ya da müşteriye asla gitmez, sunucu yol aşımını reddeder ve agent da tekrar reddeder çünkü güvenlik sınırı agent'tır: yapılandırılmış bir kökün dışındaki hiçbir şey listelenmez veya yedeklenmez, sembolik bağ gösterilir ama içine girilmez (docs/adr/0009-file-source-picker-browses-allowed-roots.md). Geçersiz bir `FileSources` kaydı başlangıçta loglanır ve atlanır; geçerli kaynaklar ve veritabanı yedekleri çalışmaya devam eder (docs/adr/0009-file-source-picker-browses-allowed-roots.md).",
      },
    ],
    shippingTitle: 'Test ve teslimat',
    shipping:
      "Pull request CI yalnızca hızlı kontrolleri çalıştırır, böylece geri bildirim kısa kalır; konteynerli entegrasyon setleri yerelde `scripts/integration/run-integration.sh` ile ve `main` üzerinde gecelik olarak çalışır (docs/adr/0006-short-pr-ci-and-local-nightly-integration.md, README.md). Geliştirici entegrasyon komutunu ve sonucunu pull request'e yazar; Playwright tarayıcı testleri ise elle çalıştırılır (README.md). API giriş noktası başlamadan önce migrasyonları uygular, dağıtım önünde nginx veya Traefik olan Docker Compose kullanır ve agent'lar mTLS ile kaydolup imzalı güncellemeler alır (README.md). Arayüz Türkçe ve İngilizce destekler (README.md).",
  },
}
