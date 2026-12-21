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
    title: "Junior Software Developer and IT Support · .NET, React, Linux",
    pdfTitle: "Muhammet Saraç - CV",
    headings: {
      summary: "Summary",
      contact: "Contact",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      languages: "Languages",
    },
    summary:
      "Junior software developer and IT support candidate working with C#/.NET, PostgreSQL, React, Linux and Docker. During internships at FLAP Yazılım and ADM Elektrik Dağıtım I built a multi-tenant backup platform, an offline-first mail client and a PostgreSQL database for IT inventory, and I built Wanetra, a self-hosted internet and WAN health monitor. Seeking junior software developer or IT support roles.",
    languages: ["English (C1)"],
    skills: [
      { heading: "Languages", items: ["C#, SQL, TypeScript, Python"] },
      { heading: "Backend", items: ["ASP.NET Core, EF Core, NestJS, REST APIs"] },
      { heading: "Frontend and Mobile", items: ["React, Flutter, React Native"] },
      { heading: "Databases", items: ["PostgreSQL, MS SQL Server, SQLite"] },
      { heading: "Tools and IT", items: ["Git/GitHub, Docker, Linux, network monitoring"] },
      { heading: "Spoken languages", items: ["Turkish (native), English (C1)"] },
    ],
    experience: [
      {
        org: "FLAP Yazılım",
        role: "Software Intern, Denizli",
        date: "Sep – Oct 2026",
        bullets: [
          "Developed a multi-tenant backup platform for files, PostgreSQL and SQL Server: ASP.NET Core API with Quartz.NET scheduling and SignalR live status, Windows and Linux agents, React UI.",
          "Developed Kaydetmail, an offline-first IMAP/SMTP mail client with a .NET 10 + PostgreSQL backend and a Flutter app.",
          "Fixed backend defects and improved UI accessibility in the E-Mutabakat reconciliation web app.",
        ],
      },
      {
        org: "ADM Elektrik Dağıtım",
        role: "IT Intern, Denizli",
        date: "Jul – Aug 2026",
        bullets: [
          "Designed and built a PostgreSQL database for IT inventory and warehouse stock with 8 tables, 10+ triggers and 10 functions.",
          "Wrote a requirements case study for a customer request covering scope, requirements and wireframes, and built a React + TypeScript prototype.",
          "Analysed SAP ABAP transport, Jira and Qlik workflows.",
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
        desc: "Open-source, self-hostable version of the multi-tenant backup system: files, PostgreSQL, SQL Server; Windows and Linux agents.",
        link: { text: "github.com/mtsarac/backup-platform", url: "https://github.com/mtsarac/backup-platform" },
      },
      {
        name: "Kaydetmail",
        desc: "Source of the offline-first IMAP/SMTP client: .NET 10 + PostgreSQL backend, Flutter app.",
        link: { text: "github.com/mtsarac/kaydetmail-mono", url: "https://github.com/mtsarac/kaydetmail-mono" },
      },
      {
        name: "Wanetra",
        desc: "Self-hosted internet and WAN health monitor: ASP.NET Core, React, SQLite, Docker.",
        link: { text: "github.com/mtsarac/Wanetra", url: "https://github.com/mtsarac/Wanetra" },
      },
    ],
    education: [
      {
        school: "Pamukkale University",
        degree: "BSc Computer Engineering",
        date: "2022 – 2026",
        meta: "GPA: 3.34 | Honor Student",
        bullets: ["Relevant courses: databases, data structures and algorithms, operating systems, computer networks, cloud computing, software engineering."],
      },
      {
        school: "University of Maribor",
        degree: "Erasmus",
        date: "Feb – Jul 2025",
        bullets: ["Erasmus exchange, object-oriented programming with C++, 3D animation and graphics with Blender."],
      },
    ],
  },
  tr: {
    lang: "tr",
    name: "Muhammet Saraç",
    title: "Junior Yazılım Geliştirici ve BT Destek · .NET, React, Linux",
    pdfTitle: "Muhammet Saraç - CV",
    headings: {
      summary: "Özet",
      contact: "İletişim",
      skills: "Yetenekler",
      experience: "Deneyim",
      projects: "Projeler",
      education: "Eğitim",
      languages: "Diller",
    },
    summary:
      "C#/.NET, PostgreSQL, React, Linux ve Docker ile çalışan junior yazılım geliştirici ve BT destek adayıyım. FLAP Yazılım ve ADM Elektrik Dağıtım stajlarında çok kiracılı bir yedekleme platformu, çevrimdışı öncelikli bir mail istemcisi ve BT envanteri için PostgreSQL veritabanı geliştirdim; kendi sunucumda barındırdığım internet ve WAN sağlık izleyicisi Wanetra'yı da geliştirdim. Junior yazılım geliştirici veya BT destek pozisyonları arıyorum.",
    languages: ["İngilizce (C1)"],
    skills: [
      { heading: "Diller", items: ["C#, SQL, TypeScript, Python"] },
      { heading: "Backend", items: ["ASP.NET Core, EF Core, NestJS, REST API"] },
      { heading: "Frontend ve Mobil", items: ["React, Flutter, React Native"] },
      { heading: "Veritabanı", items: ["PostgreSQL, MS SQL Server, SQLite"] },
      { heading: "Araçlar ve BT", items: ["Git/GitHub, Docker, Linux, ağ izleme"] },
      { heading: "Yabancı dil", items: ["Türkçe (anadili), İngilizce (C1)"] },
    ],
    experience: [
      {
        org: "FLAP Yazılım",
        role: "Yazılım Stajyeri, Denizli",
        date: "Eyl – Eki 2026",
        bullets: [
          "Dosya, PostgreSQL ve SQL Server için çok kiracılı bir yedekleme platformu geliştirdim: Quartz.NET ile zamanlama ve SignalR ile canlı durum içeren ASP.NET Core API, Windows ve Linux agent'ları, React arayüzü.",
          ".NET 10 + PostgreSQL backend ve Flutter uygulamasından oluşan, çevrimdışı öncelikli IMAP/SMTP mail istemcisi Kaydetmail'i geliştirdim.",
          "E-Mutabakat mutabakat uygulamasında backend hatalarını düzelttim ve arayüz erişilebilirliğini iyileştirdim.",
        ],
      },
      {
        org: "ADM Elektrik Dağıtım",
        role: "BT Stajyeri, Denizli",
        date: "Tem – Ağu 2026",
        bullets: [
          "BT envanteri ve depo stoğu için 8 tablo, 10'dan fazla trigger ve 10 fonksiyondan oluşan PostgreSQL veritabanı tasarlayıp geliştirdim.",
          "Bir müşteri talebi için kapsam, gereksinim ve wireframe içeren vaka çalışması hazırladım, React + TypeScript prototipi geliştirdim.",
          "SAP ABAP transport, Jira ve Qlik süreçlerini inceledim.",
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
        desc: "Çok kiracılı yedekleme sisteminin açık kaynak, kendi sunucunda çalıştırılabilen sürümü: dosya, PostgreSQL, SQL Server; Windows ve Linux agent'ları.",
        link: { text: "github.com/mtsarac/backup-platform", url: "https://github.com/mtsarac/backup-platform" },
      },
      {
        name: "Kaydetmail",
        desc: "Çevrimdışı öncelikli IMAP/SMTP istemcisinin kaynak kodu: .NET 10 + PostgreSQL backend, Flutter uygulaması.",
        link: { text: "github.com/mtsarac/kaydetmail-mono", url: "https://github.com/mtsarac/kaydetmail-mono" },
      },
      {
        name: "Wanetra",
        desc: "Kendi sunucunda barındırılan internet ve WAN sağlık izleyicisi: ASP.NET Core, React, SQLite, Docker.",
        link: { text: "github.com/mtsarac/Wanetra", url: "https://github.com/mtsarac/Wanetra" },
      },
    ],
    education: [
      {
        school: "Pamukkale Üniversitesi",
        degree: "Bilgisayar Mühendisliği Lisans",
        date: "2022 – 2026",
        meta: "GNO: 3.34 | Onur Öğrencisi",
        bullets: ["İlgili dersler: veritabanları, veri yapıları ve algoritmalar, işletim sistemleri, bilgisayar ağları, bulut bilişim, yazılım mühendisliği."],
      },
      {
        school: "Maribor Üniversitesi",
        degree: "Erasmus",
        date: "Şubat – Temmuz 2025",
        bullets: ["Erasmus değişim programı, C++ ile nesne yönelimli programlama, Blender ile 3D animasyon ve grafik."],
      },
    ],
  },
};
