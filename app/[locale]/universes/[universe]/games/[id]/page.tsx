import { notFound } from 'next/navigation';
import { ZeldaGameDetail } from '../../../../../../features/zelda/game-detail';

type ZeldaGamePageProps = {
  params: Promise<{
    locale: string;
    universe: string;
    id: string;
  }>;
};

export default async function ZeldaGamePage({
  params,
}: ZeldaGamePageProps) {
  const { universe, id } = await params;

  if (universe !== 'zelda') {
    notFound();
  }

  return <ZeldaGameDetail id={id} />;
}