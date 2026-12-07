import { z } from 'zod';

export const zeldaGameApiSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string().nullable().optional(),
  developer: z.string().nullable().optional(),
  publisher: z.string().nullable().optional(),
  released_date: z.string().nullable().optional(),
});

export const zeldaGamesApiResponseSchema = z.object({
  success: z.boolean(),
  count: z.number(),
  data: z.array(zeldaGameApiSchema),
});

export const zeldaGameSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  developer: z.string().nullable(),
  publisher: z.string().nullable(),
  releasedDate: z.string().nullable(),
});

export type ZeldaGame = z.infer<typeof zeldaGameSchema>;

export const zeldaCatalogResponseSchema = z.object({
  data: z.array(zeldaGameSchema),
  pagination: z.object({
    page: z.number().int().min(0),
    limit: z.number().int().positive(),
    returned: z.number().int().min(0),
  }),
});

export const zeldaGameDetailApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.union([
    zeldaGameApiSchema,
    z.array(zeldaGameApiSchema),
  ]),
});

export type ZeldaCatalogResponse = z.infer<
  typeof zeldaCatalogResponseSchema
>;

export const zeldaCharacterApiSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string().nullable().optional(),
  gender: z.string().nullable().optional(),
  race: z.string().nullable().optional(),
  appearances: z.array(z.string().url()).default([]),
});

export const zeldaCharactersApiResponseSchema = z.object({
  success: z.boolean(),
  count: z.number(),
  data: z.array(zeldaCharacterApiSchema),
});

export const zeldaCharacterSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  gender: z.string().nullable(),
  race: z.string().nullable(),
  appearanceIds: z.array(z.string()),
});

export const zeldaCharactersResponseSchema = z.object({
  data: z.array(zeldaCharacterSchema),
  pagination: z.object({
    page: z.number().int().min(0),
    limit: z.number().int().positive(),
    returned: z.number().int().min(0),
  }),
});

export type ZeldaCharacter = z.infer<typeof zeldaCharacterSchema>;

export const zeldaCharacterDetailApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.union([
    zeldaCharacterApiSchema,
    z.array(zeldaCharacterApiSchema),
  ]),
});