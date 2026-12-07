'use client';

import { useQuery } from '@tanstack/react-query';
import { zeldaCharacterSchema } from './schemas';

async function fetchZeldaCharacter(id: string) {
  const response = await fetch(
    `/api/zelda/characters/${encodeURIComponent(id)}`,
  );

  if (response.status === 404) {
    throw new Error('CHARACTER_NOT_FOUND');
  }

  if (!response.ok) {
    throw new Error('CHARACTER_LOAD_FAILED');
  }

  const body: unknown = await response.json();

  return zeldaCharacterSchema.parse(body);
}

export function useZeldaCharacter(id: string) {
  return useQuery({
    queryKey: ['zelda', 'characters', id],
    queryFn: () => fetchZeldaCharacter(id),
    retry: (failureCount, error) =>
      error.message !== 'CHARACTER_NOT_FOUND' && failureCount < 2,
  });
}