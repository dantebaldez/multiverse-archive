'use client';

import { useState, type FormEvent } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '../../i18n/navigation';
import { useZeldaCharacters } from './use-zelda-characters';

export function ZeldaCharactersCatalog() {
  const t = useTranslations('CharactersPage');
  const homeT = useTranslations('HomePage');
  const locale = useLocale();
  const isPortuguese = locale === 'pt-BR';

  const [searchInput, setSearchInput] = useState('');
  const [searchName, setSearchName] = useState('');
  const [page, setPage] = useState(0);

  const charactersQuery = useZeldaCharacters({
    page,
    limit: 12,
    name: searchName,
  });

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(0);
    setSearchName(searchInput.trim());
  }

  return (
    <main className="min-h-screen bg-[#090b10] text-white">
      <div className="mx-auto min-h-screen max-w-7xl px-6 py-8 sm:px-10">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            href="/"
            className="text-sm font-semibold tracking-[0.2em]"
          >
            MULTIVERSE ARCHIVE
          </Link>

          <Link
            href="/universes/zelda/characters"
            locale={isPortuguese ? 'en' : 'pt-BR'}
            aria-label={t('switchLanguage')}
            className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium transition hover:bg-white/10"
          >
            {homeT(isPortuguese ? 'switchToEnglish' : 'switchToPortuguese')}
          </Link>
        </header>

        <section className="py-14">
          <Link
            href="/universes/zelda/games"
            className="text-sm text-white/50 transition hover:text-white"
          >
            ← {t('backToGames')}
          </Link>

          <p className="mt-10 text-xs font-medium tracking-[0.24em] text-cyan-300">
            THE LEGEND OF ZELDA
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">
            {t('title')}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/60">
            {t('description')}
          </p>
        </section>

        <form
          onSubmit={handleSearch}
          className="mb-8 flex flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="character-search" className="sr-only">
            {t('searchLabel')}
          </label>

          <input
            id="character-search"
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder={t('searchPlaceholder')}
            className="min-h-12 flex-1 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm outline-none transition placeholder:text-white/35 focus:border-cyan-300"
          />

          <button
            type="submit"
            className="min-h-12 rounded-full bg-cyan-300 px-6 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            {t('searchButton')}
          </button>
        </form>

        <div aria-live="polite">
          {charactersQuery.isPending && (
            <p className="py-12 text-center text-white/60">
              {t('loading')}
            </p>
          )}

          {charactersQuery.isError && (
            <div
              role="alert"
              className="rounded-2xl border border-red-300/20 bg-red-300/5 p-6 text-center"
            >
              <p className="text-white/80">{t('loadError')}</p>

              <button
                type="button"
                onClick={() => void charactersQuery.refetch()}
                className="mt-4 text-sm text-cyan-300 underline underline-offset-4"
              >
                {t('retry')}
              </button>
            </div>
          )}

          {charactersQuery.data &&
            charactersQuery.data.data.length === 0 && (
              <p className="py-12 text-center text-white/60">
                {t('empty')}
              </p>
            )}

          {charactersQuery.data &&
            charactersQuery.data.data.length > 0 && (
              <>
                <p className="mb-5 text-sm text-white/45">
                  {charactersQuery.data.pagination.returned}{' '}
                  {t('resultsLabel')}
                </p>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {charactersQuery.data.data.map((character, index) => (
                    <article
                      key={character.id}
                      className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-cyan-300/40 hover:bg-white/[0.06]"
                    >
                      <p className="text-xs tracking-[0.18em] text-cyan-300">
                        {String(page * 12 + index + 1).padStart(2, '0')}
                      </p>

                      <h2 className="mt-8 text-xl font-semibold leading-snug">
												<Link
													href={`/universes/zelda/characters/${character.id}`}
													className="transition hover:text-cyan-300"
												>
													{character.name}
												</Link>
											</h2>

                      <p className="mt-3 line-clamp-4 text-sm leading-6 text-white/55">
                        {character.description || t('noDescription')}
                      </p>

                      <dl className="mt-6 space-y-2 border-t border-white/10 pt-4 text-xs text-white/45">
                        {character.race && (
                          <div className="flex gap-2">
                            <dt>{t('race')}:</dt>
                            <dd>{character.race}</dd>
                          </div>
                        )}

                        {character.gender && (
                          <div className="flex gap-2">
                            <dt>{t('gender')}:</dt>
                            <dd>{character.gender}</dd>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <dt>{character.appearanceIds.length}</dt>
                          <dd>{t('appearances')}</dd>
                        </div>
                      </dl>
                    </article>
                  ))}
                </div>

                <nav
                  aria-label={t('pageLabel')}
                  className="mt-10 flex items-center justify-center gap-5"
                >
                  <button
                    type="button"
                    disabled={page === 0}
                    onClick={() => setPage((currentPage) => currentPage - 1)}
                    className="rounded-full border border-white/15 px-5 py-2 text-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    {t('previous')}
                  </button>

                  <span className="text-sm text-white/50">
                    {t('pageLabel')} {page + 1}
                  </span>

                  <button
                    type="button"
                    disabled={
                      charactersQuery.data.pagination.returned <
                      charactersQuery.data.pagination.limit
                    }
                    onClick={() => setPage((currentPage) => currentPage + 1)}
                    className="rounded-full border border-white/15 px-5 py-2 text-sm transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    {t('next')}
                  </button>
                </nav>
              </>
            )}
        </div>
      </div>
    </main>
  );
}