'use client';

import { useQuery } from '@tanstack/react-query';
import { zeldaCatalogResponseSchema } from './schemas';

type ZeldaGamesQuery = {
  page: number;
  limit: number;
  name?: string;
};

async function fetchZeldaGames({
  page,
  limit,
  name,
}: ZeldaGamesQuery) {
  const searchParams = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  const normalizedName = name?.trim();

  if (normalizedName) {
    searchParams.set('name', normalizedName);
  }

  const response = await fetch(`/api/zelda/games?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error('Não foi possível carregar os jogos de Zelda.');
  }

  const body: unknown = await response.json();

  return zeldaCatalogResponseSchema.parse(body);
}

export function useZeldaGames({
  page,
  limit,
  name,
}: ZeldaGamesQuery) {
  const normalizedName = name?.trim() ?? '';

  return useQuery({
    queryKey: ['zelda', 'games', { page, limit, name: normalizedName }],
    queryFn: () => fetchZeldaGames({ page, limit, name: normalizedName }),
  });
}