'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '../../i18n/navigation';
import { useZeldaGame } from './use-zelda-game';

type ZeldaGameDetailProps = {
  id: string;
};

export function ZeldaGameDetail({ id }: ZeldaGameDetailProps) {
  const t = useTranslations('GameDetail');
  const homeT = useTranslations('HomePage');
  const locale = useLocale();
  const isPortuguese = locale === 'pt-BR';

  const gameQuery = useZeldaGame(id);

  return (
    <main className="min-h-screen bg-[#090b10] text-white">
      <div className="mx-auto min-h-screen max-w-5xl px-6 py-8 sm:px-10">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            href="/"
            className="text-sm font-semibold tracking-[0.2em]"
          >
            MULTIVERSE ARCHIVE
          </Link>

          <Link
            href={`/universes/zelda/games/${id}`}
            locale={isPortuguese ? 'en' : 'pt-BR'}
            aria-label={t('dataSource')}
            className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium transition hover:bg-white/10"
          >
            {homeT(isPortuguese ? 'switchToEnglish' : 'switchToPortuguese')}
          </Link>
        </header>

        <div className="py-12">
          <Link
            href="/universes/zelda/games"
            className="text-sm text-white/50 transition hover:text-white"
          >
            ← {t('backToGames')}
          </Link>

          {gameQuery.isPending && (
            <p className="py-20 text-center text-white/60">{t('loading')}</p>
          )}

          {gameQuery.isError && (
            <section
              role="alert"
              className="mt-12 rounded-3xl border border-red-300/20 bg-red-300/5 p-8 text-center"
            >
              <p className="text-white/80">
                {gameQuery.error.message === 'GAME_NOT_FOUND'
                  ? t('notFound')
                  : t('loadError')}
              </p>

              {gameQuery.error.message !== 'GAME_NOT_FOUND' && (
                <button
                  type="button"
                  onClick={() => void gameQuery.refetch()}
                  className="mt-4 text-sm text-cyan-300 underline underline-offset-4"
                >
                  {t('retry')}
                </button>
              )}
            </section>
          )}

          {gameQuery.data && (
            <>
              <p className="mt-12 text-xs font-medium tracking-[0.24em] text-cyan-300">
                THE LEGEND OF ZELDA
              </p>

              <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                {gameQuery.data.name}
              </h1>

              <section className="mt-10 grid gap-4 sm:grid-cols-3">
                {gameQuery.data.releasedDate && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-xs text-white/45">{t('releaseDate')}</p>
                    <p className="mt-2 font-medium">
                      {gameQuery.data.releasedDate}
                    </p>
                  </div>
                )}

                {gameQuery.data.developer && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-xs text-white/45">{t('developer')}</p>
                    <p className="mt-2 font-medium">
                      {gameQuery.data.developer}
                    </p>
                  </div>
                )}

                {gameQuery.data.publisher && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-xs text-white/45">{t('publisher')}</p>
                    <p className="mt-2 font-medium">
                      {gameQuery.data.publisher}
                    </p>
                  </div>
                )}
              </section>

              <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                <h2 className="text-lg font-semibold">{t('description')}</h2>
                <p className="mt-4 whitespace-pre-line leading-8 text-white/65">
                  {gameQuery.data.description || t('noDescription')}
                </p>
              </section>

              <p className="mt-6 text-xs text-white/40">
                {t('dataSource')}:{' '}
                <a
                  href="https://docs.zelda.fanapis.com/docs/games"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4 hover:text-white/70"
                >
                  Zelda API
                </a>
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}