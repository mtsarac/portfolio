export const contact = [
  { text: "mtsarac03@gmail.com", url: "mailto:mtsarac03@gmail.com" },
  { text: "+90 541 614 8690", url: "tel:+905416148690" },
  { text: "github.com/mtsarac", url: "https://github.com/mtsarac" },
  { text: "linkedin.com/in/mtsarac", url: "https://linkedin.com/in/mtsarac" },
  { text: "msarac.me", url: "https://msarac.me" },
  { text: "Merkezefendi/Denizli" },
];

export const content = {
  en: {
    lang: "en",
    name: "Muhammet Saraç",
    title: "Computer Engineer",
    pdfTitle: "Muhammet Saraç - CV",
    headings: {
      summary: "Summary",
      contact: "Contact",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
    },
    summary:
      "Computer engineering graduate (Pamukkale University, October 2026, GPA 3.34/4.00, honor student) building backend-heavy web applications with .NET, PostgreSQL and React. Built a multi-tenant backup platform and an offline-first mail client during a software internship. Seeking junior software developer roles.",
    skills: [
      { heading: "Programming Languages", items: ["C#, Java, TypeScript", "SQL, HTML, CSS"] },
      {
        heading: "Frameworks & Technologies",
        items: [
          "Frontend: React, Next.js",
          "Mobile: React Native, Flutter, Expo",
          "Backend: .NET, .NET Web API, NestJS, REST API",
          "Databases: PostgreSQL, MS SQL Server",
        ],
      },
      { heading: "Tools & Software", items: ["Git/GitHub, Docker, Linux"] },
    ],
    experience: [
      {
        org: "ADM Elektrik Dağıtım",
        role: "IT Intern, Denizli",
        date: "Jul – Aug 2026",
        bullets: [
          "Built a complete PostgreSQL database for IT inventory and stock.",
          "Completed customer request case study: scope, requirements, wireframes, React prototype.",
          "Reviewed SAP, Jira and Qlik workflows.",
          "References available on request.",
        ],
      },
      {
        org: "FLAP Yazılım",
        role: "Software Intern, Denizli",
        date: "Sep – Oct 2026",
        bullets: [
          "Built a backup platform for files, PostgreSQL and SQL Server: multi-tenant ASP.NET Core API, Windows and Linux agents, React UI.",
          "Built offline-first IMAP/SMTP mail client: .NET 10 + PostgreSQL backend, Flutter app.",
          "Small contribution to E-Mutabakat reconciliation web app: backend fixes, accessible UI.",
          "References available on request.",
        ],
      },
      {
        org: "TNC Group / Social Office",
        role: "IT Intern",
        date: "2026",
        bullets: [
          "Built Python CLI app with JSON storage.",
          "Delivered Excel dashboard, AutoCAD drawing and Blender 3D room.",
        ],
      },
    ],
    projects: [
      {
        name: "Adrenal Anomaly Detection System",
        desc: "Thesis project. NestJS + PostgreSQL + JWT backend and React Native MRI/AI app. Private, details on request.",
      },
      {
        name: "Backup Platform",
        desc: "Multi-tenant backup for files, PostgreSQL and SQL Server with Windows and Linux agents. Open source:",
        link: { text: "backup-platform", url: "https://github.com/mtsarac/backup-platform" },
      },
      {
        name: "Kaydetmail",
        desc: "Offline-first IMAP/SMTP client: .NET 10 + PostgreSQL backend, Flutter app. Open source:",
        link: { text: "kaydetmail-mono", url: "https://github.com/mtsarac/kaydetmail-mono" },
      },
      {
        name: "Wanetra",
        desc: "Self-hosted internet and WAN health monitor: ASP.NET Core, React, SQLite, Docker. Open source:",
        link: { text: "Wanetra", url: "https://github.com/mtsarac/Wanetra" },
      },
    ],
    education: [
      {
        school: "Pamukkale University",
        degree: "BSc Computer Engineering",
        date: "2022 – 2026",
        meta: "GPA: 3.34 | Honor Student",
        bullets: [
          "Data structures, algorithms, databases, operating systems.",
          "Software engineering, web technologies, computer networks.",
          "Machine learning, AI, computer graphics, cloud computing.",
        ],
      },
      {
        school: "University of Maribor",
        degree: "Erasmus",
        date: "Feb – Jul 2025",
        bullets: ["Erasmus exchange, OOP with C++.", "3D animation and graphics with Blender."],
      },
    ],
  },
  tr: {
    lang: "tr",
    name: "Muhammet Saraç",
    title: "Bilgisayar Mühendisi",
    pdfTitle: "Muhammet Saraç - CV",
    headings: {
      summary: "Özet",
      contact: "İletişim",
      skills: "Yetenekler",
      experience: "Deneyim",
      projects: "Projeler",
      education: "Eğitim",
    },
    summary:
      "Bilgisayar mühendisliği mezunu (Pamukkale Üniversitesi, Ekim 2026, 3.34/4.00 not ortalaması, onur öğrencisi). .NET, PostgreSQL ve React ile backend ağırlıklı web uygulamaları geliştiriyorum. Yazılım stajında çok kiracılı bir yedekleme platformu ve çevrimdışı öncelikli bir mail istemcisi geliştirdim. Junior yazılım geliştirici pozisyonları arıyorum.",
    skills: [
      { heading: "Programlama Dilleri", items: ["C#, Java, TypeScript", "SQL, HTML, CSS"] },
      {
        heading: "Framework ve Teknolojiler",
        items: [
          "Frontend: React, Next.js",
          "Mobil: React Native, Flutter, Expo",
          "Backend: .NET, .NET Web API, NestJS, REST API",
          "Veritabanı: PostgreSQL, MS SQL Server",
        ],
      },
      { heading: "Araçlar ve Yazılımlar", items: ["Git/GitHub, Docker, Linux"] },
    ],
    experience: [
      {
        org: "ADM Elektrik Dağıtım",
        role: "BT Stajyeri, Denizli",
        date: "Tem – Ağu 2026",
        bullets: [
          "BT envanter ve zimmet için eksiksiz bir PostgreSQL veritabanı kurdum.",
          "Müşteri talep case study: kapsam, gereksinimler, wireframe, React prototipi.",
          "SAP, Jira ve Qlik süreçleri incelemesi.",
          "Referans istenirse paylaşılır.",
        ],
      },
      {
        org: "FLAP Yazılım",
        role: "Yazılım Stajyeri, Denizli",
        date: "Eyl – Eki 2026",
        bullets: [
          "Dosya, PostgreSQL ve SQL Server için yedekleme platformu: çok kiracılı ASP.NET Core API, Windows ve Linux agent'ları, React arayüzü.",
          "Çevrimdışı öncelikli IMAP/SMTP mail istemcisi: .NET 10 + PostgreSQL backend, Flutter uygulaması.",
          "E-Mutabakat web uygulamasına küçük katkı: backend düzeltmeleri, erişilebilir arayüz.",
          "Referans istenirse paylaşılır.",
        ],
      },
      {
        org: "TNC Group / Social Office",
        role: "BT Stajyeri",
        date: "2026",
        bullets: [
          "JSON tabanlı Python CLI uygulaması geliştirdim.",
          "Excel dashboard, AutoCAD çizim ve Blender 3D oda teslim ettim.",
        ],
      },
    ],
    projects: [
      {
        name: "Adrenal Anomali Tespit Sistemi",
        desc: "Tez projesi. JWT'li NestJS + PostgreSQL backend ve React Native MRI/AI uygulaması. Özel, detaylar istek üzerine.",
      },
      {
        name: "Backup Platform",
        desc: "Dosya, PostgreSQL ve SQL Server için çok kiracılı yedekleme, Windows ve Linux agent'ları. Açık kaynak:",
        link: { text: "backup-platform", url: "https://github.com/mtsarac/backup-platform" },
      },
      {
        name: "Kaydetmail",
        desc: "Çevrimdışı öncelikli IMAP/SMTP istemcisi: .NET 10 + PostgreSQL backend, Flutter uygulaması. Açık kaynak:",
        link: { text: "kaydetmail-mono", url: "https://github.com/mtsarac/kaydetmail-mono" },
      },
      {
        name: "Wanetra",
        desc: "Kendi sunucunda çalışan internet ve WAN sağlığı izleyicisi: ASP.NET Core, React, SQLite, Docker. Açık kaynak:",
        link: { text: "Wanetra", url: "https://github.com/mtsarac/Wanetra" },
      },
    ],
    education: [
      {
        school: "Pamukkale Üniversitesi",
        degree: "Bilgisayar Mühendisliği Lisans",
        date: "2022 – 2026",
        meta: "GNO: 3.34 | Onur Öğrencisi",
        bullets: [
          "Veri yapıları, algoritmalar, veritabanları, işletim sistemleri.",
          "Yazılım mühendisliği, web teknolojileri, bilgisayar ağları.",
          "Makine öğrenmesi, yapay zeka, grafik, bulut bilişim.",
        ],
      },
      {
        school: "Maribor Üniversitesi",
        degree: "Erasmus",
        date: "Şubat – Temmuz 2025",
        bullets: ["Erasmus değişim programı, C++ ile OOP.", "Blender ile 3D animasyon ve grafik."],
      },
    ],
  },
};
