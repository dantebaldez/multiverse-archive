import { notFound } from 'next/navigation';
import { ZeldaCharactersCatalog } from '../../../../../features/zelda/characters-catalog';

type ZeldaCharactersPageProps = {
  params: Promise<{
    locale: string;
    universe: string;
  }>;
};

export default async function ZeldaCharactersPage({
  params,
}: ZeldaCharactersPageProps) {
  const { universe } = await params;

  if (universe !== 'zelda') {
    notFound();
  }

  return <ZeldaCharactersCatalog />;
}