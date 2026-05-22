import z from 'zod';

export const TraitSchema = z.object({
  index: z.string().describe('Unique identifier to query'),
  races: z
    .array(
      z.object({
        index: z.string().describe('Unique identifier for the race'),
        name: z.string().describe('Name of the race'),
        url: z.string().describe('API endpoint for the race'),
      }),
    )
    .describe('List of races that have this trait'),
  subraces: z
    .array(
      z.object({
        index: z.string().describe('Unique identifier for the subrace'),
        name: z.string().describe('Name of the subrace'),
        url: z.string().describe('API endpoint for the subrace'),
      }),
    )
    .describe('List of subraces that have this trait'),
  name: z.string().describe('Name of the trait'),
  desc: z.array(z.string()).describe('Description of the trait'),
  proficiencies: z
    .array(
      z.object({
        index: z.string().describe('Unique identifier for the proficiency'),
        name: z.string().describe('Name of the proficiency'),
        url: z.string().describe('API endpoint for the proficiency'),
      }),
    )
    .describe('List of proficiencies granted by this trait'),
  url: z.string().describe('API endpoint for this trait'),
  updated_at: z.string().describe('Last update timestamp for this trait'),
});

export type Trait = z.infer<typeof TraitSchema>;
