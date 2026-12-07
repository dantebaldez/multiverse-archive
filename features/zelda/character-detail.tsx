'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '../../i18n/navigation';
import { useZeldaGame } from './use-zelda-game';
import { useZeldaCharacter } from './use-zelda-character';

type ZeldaCharacterDetailProps = {
  id: string;
};

function RelatedGame({ id }: { id: string }) {
  const t = useTranslations('CharacterDetail');
  const gameQuery = useZeldaGame(id);

  const label = gameQuery.isPending
    ? t('loadingGame')
    : gameQuery.data?.name ?? t('viewGame');

  return (
    <li>
      <Link
        href={`/universes/zelda/games/${id}`}
        className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70 transition hover:border-cyan-300/40 hover:text-cyan-300"
      >
        {label} →
      </Link>
    </li>
  );
}

export function ZeldaCharacterDetail({ id }: ZeldaCharacterDetailProps) {
  const t = useTranslations('CharacterDetail');
  const homeT = useTranslations('HomePage');
  const locale = useLocale();
  const isPortuguese = locale === 'pt-BR';

  const characterQuery = useZeldaCharacter(id);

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
            href={`/universes/zelda/characters/${id}`}
            locale={isPortuguese ? 'en' : 'pt-BR'}
            aria-label={t('switchLanguage')}
            className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium transition hover:bg-white/10"
          >
            {homeT(isPortuguese ? 'switchToEnglish' : 'switchToPortuguese')}
          </Link>
        </header>

        <div className="py-12">
          <Link
            href="/universes/zelda/characters"
            className="text-sm text-white/50 transition hover:text-white"
          >
            ← {t('backToCharacters')}
          </Link>

          {characterQuery.isPending && (
            <p className="py-20 text-center text-white/60">
              {t('loading')}
            </p>
          )}

          {characterQuery.isError && (
            <section
              role="alert"
              className="mt-12 rounded-3xl border border-red-300/20 bg-red-300/5 p-8 text-center"
            >
              <p className="text-white/80">
                {characterQuery.error.message === 'CHARACTER_NOT_FOUND'
                  ? t('notFound')
                  : t('loadError')}
              </p>

              {characterQuery.error.message !== 'CHARACTER_NOT_FOUND' && (
                <button
                  type="button"
                  onClick={() => void characterQuery.refetch()}
                  className="mt-4 text-sm text-cyan-300 underline underline-offset-4"
                >
                  {t('retry')}
                </button>
              )}
            </section>
          )}

          {characterQuery.data && (
            <>
              <p className="mt-12 text-xs font-medium tracking-[0.24em] text-cyan-300">
                THE LEGEND OF ZELDA
              </p>

              <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                {characterQuery.data.name}
              </h1>

              {(characterQuery.data.race || characterQuery.data.gender) && (
                <dl className="mt-10 grid gap-4 sm:grid-cols-2">
                  {characterQuery.data.race && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                      <dt className="text-xs text-white/45">{t('race')}</dt>
                      <dd className="mt-2 font-medium">
                        {characterQuery.data.race}
                      </dd>
                    </div>
                  )}

                  {characterQuery.data.gender && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                      <dt className="text-xs text-white/45">{t('gender')}</dt>
                      <dd className="mt-2 font-medium">
                        {characterQuery.data.gender}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                <h2 className="text-lg font-semibold">{t('description')}</h2>
                <p className="mt-4 whitespace-pre-line leading-8 text-white/65">
                  {characterQuery.data.description || t('notFound')}
                </p>
              </section>

              <section className="mt-10">
                <h2 className="text-xl font-semibold">{t('appearances')}</h2>

                {characterQuery.data.appearanceIds.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-3">
                    {characterQuery.data.appearanceIds.map((gameId) => (
                      <RelatedGame key={gameId} id={gameId} />
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-sm text-white/50">
                    {t('noGames')}
                  </p>
                )}
              </section>

              <p className="mt-8 text-xs text-white/40">
                {t('dataSource')}:{' '}
                <a
                  href="https://docs.zelda.fanapis.com/docs/characters"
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