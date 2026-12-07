'use client';

import { useQuery } from '@tanstack/react-query';
import { zeldaCharactersResponseSchema } from './schemas';

type ZeldaCharactersQuery = {
  page: number;
  limit: number;
  name?: string;
};

async function fetchZeldaCharacters({
  page,
  limit,
  name,
}: ZeldaCharactersQuery) {
  const searchParams = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  const normalizedName = name?.trim();

  if (normalizedName) {
    searchParams.set('name', normalizedName);
  }

  const response = await fetch(
    `/api/zelda/characters?${searchParams.toString()}`,
  );

  if (!response.ok) {
    throw new Error('Não foi possível carregar os personagens.');
  }

  const body: unknown = await response.json();

  return zeldaCharactersResponseSchema.parse(body);
}

export function useZeldaCharacters({
  page,
  limit,
  name,
}: ZeldaCharactersQuery) {
  const normalizedName = name?.trim() ?? '';

  return useQuery({
    queryKey: [
      'zelda',
      'characters',
      { page, limit, name: normalizedName },
    ],
    queryFn: () =>
      fetchZeldaCharacters({ page, limit, name: normalizedName }),
  });
}