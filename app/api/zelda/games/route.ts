import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  zeldaGameSchema,
  zeldaGamesApiResponseSchema,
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

  const apiUrl = new URL('https://zelda.fanapis.com/api/games');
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
    const result = zeldaGamesApiResponseSchema.safeParse(body);

    if (!result.success || !result.data.success) {
      throw new Error('A resposta da API não tem o formato esperado.');
    }

    const games = result.data.data.map((game) =>
      zeldaGameSchema.parse({
        id: game.id,
        name: game.name.trim(),
        description: game.description?.trim() || null,
        developer: game.developer?.trim() || null,
        publisher: game.publisher?.trim() || null,
        releasedDate: game.released_date?.trim() || null,
      }),
    );

    return NextResponse.json({
      data: games,
      pagination: {
        page: query.data.page,
        limit: query.data.limit,
        returned: games.length,
      },
    });
  } catch (error) {
    console.error('Erro ao consultar a Zelda API:', error);

    return NextResponse.json(
      { error: 'Não foi possível carregar os jogos de Zelda.' },
      { status: 502 },
    );
  }
}