'use client';

import { useQuery } from '@tanstack/react-query';
import { zeldaGameSchema } from './schemas';

async function fetchZeldaGame(id: string) {
  const response = await fetch(
    `/api/zelda/games/${encodeURIComponent(id)}`,
  );

  if (response.status === 404) {
    throw new Error('GAME_NOT_FOUND');
  }

  if (!response.ok) {
    throw new Error('GAME_LOAD_FAILED');
  }

  const body: unknown = await response.json();

  return zeldaGameSchema.parse(body);
}

export function useZeldaGame(id: string) {
  return useQuery({
    queryKey: ['zelda', 'games', id],
    queryFn: () => fetchZeldaGame(id),
    retry: (failureCount, error) =>
      error.message !== 'GAME_NOT_FOUND' && failureCount < 2,
  });
}