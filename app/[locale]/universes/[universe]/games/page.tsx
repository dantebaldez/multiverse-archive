import { notFound } from 'next/navigation';
import { ZeldaGamesCatalog } from '../../../../../features/zelda/games-catalog';

type ZeldaGamesPageProps = {
  params: Promise<{
    locale: string;
    universe: string;
  }>;
};

export default async function ZeldaGamesPage({
  params,
}: ZeldaGamesPageProps) {
  const { universe } = await params;

  if (universe !== 'zelda') {
    notFound();
  }

  return <ZeldaGamesCatalog />;
}