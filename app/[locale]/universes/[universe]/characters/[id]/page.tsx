import { notFound } from 'next/navigation';
import { ZeldaCharacterDetail } from '../../../../../../features/zelda/character-detail';

type ZeldaCharacterPageProps = {
  params: Promise<{
    locale: string;
    universe: string;
    id: string;
  }>;
};

export default async function ZeldaCharacterPage({
  params,
}: ZeldaCharacterPageProps) {
  const { universe, id } = await params;

  if (universe !== 'zelda') {
    notFound();
  }

  return <ZeldaCharacterDetail id={id} />;
}