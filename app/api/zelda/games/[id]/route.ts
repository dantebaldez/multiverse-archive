import { NextResponse } from 'next/server';
import {
  zeldaGameDetailApiResponseSchema,
  zeldaGameSchema,
} from '@/features/zelda/schemas';

type GameRouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  { params }: GameRouteContext,
) {
  const { id } = await params;
  const apiUrl = `https://zelda.fanapis.com/api/games/${encodeURIComponent(id)}`;

  try {
    const response = await fetch(apiUrl, {
      next: { revalidate: 3600 },
    });

    if (response.status === 404) {
      return NextResponse.json(
        { error: 'Jogo não encontrado.' },
        { status: 404 },
      );
    }

    if (!response.ok) {
      throw new Error(`A API respondeu com status ${response.status}.`);
    }

    const body: unknown = await response.json();
    const result = zeldaGameDetailApiResponseSchema.safeParse(body);

    if (!result.success || !result.data.success) {
      throw new Error('A resposta da API não tem o formato esperado.');
    }

    const apiGame = Array.isArray(result.data.data)
      ? result.data.data[0]
      : result.data.data;

    if (!apiGame) {
      return NextResponse.json(
        { error: 'Jogo não encontrado.' },
        { status: 404 },
      );
    }

    const game = zeldaGameSchema.parse({
      id: apiGame.id,
      name: apiGame.name.trim(),
      description: apiGame.description?.trim() || null,
      developer: apiGame.developer?.trim() || null,
      publisher: apiGame.publisher?.trim() || null,
      releasedDate: apiGame.released_date?.trim() || null,
    });

    return NextResponse.json(game);
  } catch (error) {
    console.error('Erro ao consultar os detalhes do jogo:', error);

    return NextResponse.json(
      { error: 'Não foi possível carregar os detalhes do jogo.' },
      { status: 502 },
    );
  }
}