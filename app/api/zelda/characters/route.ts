import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  zeldaCharacterSchema,
  zeldaCharactersApiResponseSchema,
} from '@/features/zelda/schemas';

const querySchema = z.object({
  page: z.coerce.number().int().min(0).default(0),
  limit: z.coerce.number().int().min(1).max(100).default(12),
  name: z.string().trim().min(1).max(80).optional(),
});

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);

  const query = querySchema.safeParse({
    page: requestUrl.searchParams.get('page') ?? undefined,
    limit: requestUrl.searchParams.get('limit') ?? undefined,
    name: requestUrl.searchParams.get('name') ?? undefined,
  });

  if (!query.success) {
    return NextResponse.json(
      { error: 'Os filtros enviados são inválidos.' },
      { status: 400 },
    );
  }

  const apiUrl = new URL('https://zelda.fanapis.com/api/characters');
  apiUrl.searchParams.set('page', String(query.data.page));
  apiUrl.searchParams.set('limit', String(query.data.limit));

  if (query.data.name) {
    apiUrl.searchParams.set('name', query.data.name);
  }

  try {
    const response = await fetch(apiUrl, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`A API respondeu com status ${response.status}.`);
    }

    const body: unknown = await response.json();
    const result = zeldaCharactersApiResponseSchema.safeParse(body);

    if (!result.success || !result.data.success) {
      throw new Error('A resposta da API não tem o formato esperado.');
    }

    const characters = result.data.data.map((character) => {
      const appearanceIds = character.appearances
        .map((appearance) =>
          new URL(appearance).pathname.split('/').filter(Boolean).pop() ?? null,
        )
        .filter((id): id is string => id !== null);

      return zeldaCharacterSchema.parse({
        id: character.id,
        name: character.name.trim(),
        description: character.description?.trim() || null,
        gender: character.gender?.trim() || null,
        race: character.race?.trim() || null,
        appearanceIds,
      });
    });

    return NextResponse.json({
      data: characters,
      pagination: {
        page: query.data.page,
        limit: query.data.limit,
        returned: characters.length,
      },
    });
  } catch (error) {
    console.error('Erro ao consultar a Zelda API:', error);

    return NextResponse.json(
      { error: 'Não foi possível carregar os personagens de Zelda.' },
      { status: 502 },
    );
  }
}