import AnimatedContent from "../../components/AnimatedContent";
import { useHydrated } from "../../hooks/useHydrated";
import { useI18n } from "../../hooks/useI18n";
import { useLogger } from "../../hooks/useLogger";
import { cvFiles } from "./cvFiles";
import { Terminal } from "./Terminal";

function Portrait() {
  return (
    <div className="hero-portrait relative h-56 w-56 shrink-0 max-w-full lg:h-96 lg:w-96">
      <picture className="hero-portrait-preview block h-full w-full overflow-hidden rounded-full shadow-sm isolate">
        <source srcSet="/myself-400w.webp 400w, /myself-800w.webp 800w" type="image/webp" sizes="(min-width: 1024px) 384px, 224px" />
        <img
          src="/myself-400w.jpg"
          srcSet="/myself-400w.jpg 400w, /myself-800w.jpg 800w"
          sizes="(min-width: 1024px) 384px, 224px"
          alt="Muhammet Saraç"
          width={400}
          height={400}
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </picture>
    </div>
  );
}

export function HeroSection() {
  const { t, lang } = useI18n();
  const { logger } = useLogger();
  const cvHref = cvFiles[lang];
  const hydrated = useHydrated();
  const variant = hydrated && new URLSearchParams(window.location.search).get("hero") === "terminal" ? "terminal" : "portrait";

  return (
    <section id="hero" className="scroll-mt-16 px-4">
      <AnimatedContent distance={40} duration={0.7} threshold={0.12} className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl items-center py-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:grid-rows-[auto_auto]">
          <div className="text-left lg:col-start-1 lg:row-start-1">
            <h1 className="text-5xl sm:text-6xl font-bold mb-4 text-neutral-900 dark:text-neutral-100">
              {t("hero.title")}
            </h1>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-6">
              {t("hero.subtitle")}
            </p>
            <p className="max-w-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {t("hero.description")}
            </p>
            <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
              {t("hero.status")}
            </p>
            <div className="flex flex-wrap justify-start gap-4 mt-10 max-w-full">
              <a
                href={cvHref}
                download
                onClick={() => logger.logEvent('cv_download', { lang })}
                className="px-6 py-3 rounded-lg bg-brand text-white font-medium hover:opacity-90 transition-colors whitespace-nowrap"
              >
                {t("hero.cv")}
              </a>
              <a
                href="#contact"
                onClick={() => logger.logEvent('hero_cta_click', { target: 'contact', lang })}
                className="px-6 py-3 rounded-lg border border-neutral-300 text-neutral-800 font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                {t("nav.contact")}
              </a>
            </div>
          </div>
          {variant === "portrait" && (
            <div className="flex justify-start lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:items-center lg:justify-center">
              <Portrait />
            </div>
          )}
          <div className="lg:col-start-1 lg:row-start-2">
            <Terminal />
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
