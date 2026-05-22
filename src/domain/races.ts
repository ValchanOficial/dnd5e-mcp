import z from 'zod';

export const RaceSchema = z.object({
  index: z.string().describe('Unique identifier for the race'),
  name: z.string().describe('Name of the race'),
  speed: z.number().describe('Base walking speed of the race in feet'),
  ability_bonuses: z
    .array(
      z.object({
        ability_score: z.object({
          index: z.string().describe('Unique identifier for the ability score'),
          name: z.string().describe('Name of the ability score'),
          url: z.string().describe('API endpoint for the ability score'),
        }),
        bonus: z.number().describe('Ability score bonus provided by the race'),
      }),
    )
    .describe('List of ability score bonuses provided by the race'),
  age: z.string().describe('Typical age range and lifespan of the race'),
  alignment: z.string().describe('Typical alignment tendencies of the race'),
  size: z
    .string()
    .describe('Size category of the race (e.g., Small, Medium, Large)'),
  size_description: z
    .string()
    .describe("Description of the race's size and physical characteristics"),
  languages: z
    .array(
      z.object({
        index: z.string().describe('Unique identifier for the language'),
        name: z.string().describe('Name of the language'),
        url: z.string().describe('API endpoint for the language'),
      }),
    )
    .describe('List of languages spoken by the race'),
  language_desc: z
    .string()
    .describe("Description of the race's languages and communication"),
  traits: z
    .array(
      z.object({
        index: z.string().describe('Unique identifier for the trait'),
        name: z.string().describe('Name of the trait'),
        url: z.string().describe('API endpoint for the trait'),
      }),
    )
    .describe('List of traits possessed by the race'),
  subraces: z
    .array(
      z.object({
        index: z.string().describe('Unique identifier for the subrace'),
        name: z.string().describe('Name of the subrace'),
        url: z.string().describe('API endpoint for the subrace'),
      }),
    )
    .describe('List of subraces belonging to the race'),
  url: z.string().describe('API endpoint for the race'),
  updated_at: z
    .string()
    .describe('Timestamp of the last update to the race data'),
});

export type Race = z.infer<typeof RaceSchema>;

export const RaceListSchema = z.object({
  count: z.number().describe('Total number of races available'),
  results: z
    .array(
      z.object({
        index: z.string().describe('Unique identifier for the race'),
        name: z.string().describe('Name of the race'),
        url: z.string().describe('API endpoint for the race'),
      }),
    )
    .describe('List of races with basic information'),
});

export type RaceList = z.infer<typeof RaceListSchema>;
