import { NextResponse } from 'next/server';
import {
  zeldaCharacterDetailApiResponseSchema,
  zeldaCharacterSchema,
} from '@/features/zelda/schemas';

type CharacterRouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  { params }: CharacterRouteContext,
) {
  const { id } = await params;
  const apiUrl = `https://zelda.fanapis.com/api/characters/${encodeURIComponent(id)}`;

  try {
    const response = await fetch(apiUrl, {
      next: { revalidate: 3600 },
    });

    if (response.status === 404) {
      return NextResponse.json(
        { error: 'Personagem não encontrado.' },
        { status: 404 },
      );
    }

    if (!response.ok) {
      throw new Error(`A API respondeu com status ${response.status}.`);
    }

    const body: unknown = await response.json();
    const result = zeldaCharacterDetailApiResponseSchema.safeParse(body);

    if (!result.success || !result.data.success) {
      throw new Error('A resposta da API não tem o formato esperado.');
    }

    const apiCharacter = Array.isArray(result.data.data)
      ? result.data.data[0]
      : result.data.data;

    if (!apiCharacter) {
      return NextResponse.json(
        { error: 'Personagem não encontrado.' },
        { status: 404 },
      );
    }

    const appearanceIds = apiCharacter.appearances
      .map((appearance) =>
        new URL(appearance).pathname.split('/').filter(Boolean).pop() ?? null,
      )
      .filter((gameId): gameId is string => gameId !== null);

    const character = zeldaCharacterSchema.parse({
      id: apiCharacter.id,
      name: apiCharacter.name.trim(),
      description: apiCharacter.description?.trim() || null,
      gender: apiCharacter.gender?.trim() || null,
      race: apiCharacter.race?.trim() || null,
      appearanceIds,
    });

    return NextResponse.json(character);
  } catch (error) {
    console.error('Erro ao consultar os detalhes do personagem:', error);

    return NextResponse.json(
      { error: 'Não foi possível carregar os detalhes do personagem.' },
      { status: 502 },
    );
  }
}