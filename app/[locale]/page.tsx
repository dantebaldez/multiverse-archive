import { useLocale, useTranslations } from 'next-intl';
import { Link } from '../../i18n/navigation';

export default function HomePage() {
  const t = useTranslations('HomePage');
  const locale = useLocale();
  const isPortuguese = locale === 'pt-BR';

  return (
    <main className="min-h-screen bg-[#090b10] text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-8 sm:px-10">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <p className="text-sm font-semibold tracking-[0.2em]">
            MULTIVERSE ARCHIVE
          </p>

          <div className="flex items-center gap-6">
            <p className="hidden text-xs tracking-[0.16em] text-white/50 sm:block">
              INDEPENDENT KNOWLEDGE PLATFORM
            </p>

            <Link
              href="/"
              locale={isPortuguese ? 'en' : 'pt-BR'}
              className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/10"
            >
              {t(isPortuguese ? 'switchToEnglish' : 'switchToPortuguese')}
            </Link>
          </div>
        </header>

        <section className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs font-medium tracking-[0.24em] text-cyan-300">
              {t('eyebrow')}
            </p>

            <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
              {t('title')}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
              {t('subtitle')}
            </p>

            <Link
              href="/universes/zelda/games"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              {t('cta')}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <article
            id="universes"
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10"
          >
            <p className="text-xs tracking-[0.2em] text-cyan-300">
              {t('featuredLabel')}
            </p>

            <h2 className="mt-16 text-3xl font-semibold">{t('zelda')}</h2>

            <p className="mt-4 leading-7 text-white/60">
              {t('zeldaDescription')}
            </p>

            <div className="mt-10 border-t border-white/10 pt-5 text-xs tracking-[0.16em] text-white/40">
              UNIVERSE 01
            </div>
          </article>
        </section>

        <footer className="border-t border-white/10 pt-5 text-sm text-white/40">
          {t('footer')}
        </footer>
      </div>
    </main>
  );
}