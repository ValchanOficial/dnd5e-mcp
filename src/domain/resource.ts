import z from 'zod';

export const ResourceSchema = z.object({
  'ability-scores': z.string().describe('Endpoint for ability scores'),
  alignments: z.string().describe('Endpoint for alignments'),
  backgrounds: z.string().describe('Endpoint for backgrounds'),
  classes: z.string().describe('Endpoint for classes'),
  conditions: z.string().describe('Endpoint for conditions'),
  'damage-types': z.string().describe('Endpoint for damage types'),
  equipment: z.string().describe('Endpoint for equipment'),
  'equipment-categories': z
    .string()
    .describe('Endpoint for equipment categories'),
  feats: z.string().describe('Endpoint for feats'),
  features: z.string().describe('Endpoint for features'),
  languages: z.string().describe('Endpoint for languages'),
  'magic-items': z.string().describe('Endpoint for magic items'),
  'magic-schools': z.string().describe('Endpoint for magic schools'),
  monsters: z.string().describe('Endpoint for monsters'),
  proficiencies: z.string().describe('Endpoint for proficiencies'),
  races: z.string().describe('Endpoint for races'),
  'rule-sections': z.string().describe('Endpoint for rule sections'),
  rules: z.string().describe('Endpoint for rules'),
  skills: z.string().describe('Endpoint for skills'),
  spells: z.string().describe('Endpoint for spells'),
  subclasses: z.string().describe('Endpoint for subclasses'),
  subraces: z.string().describe('Endpoint for subraces'),
  traits: z.string().describe('Endpoint for traits'),
  'weapon-properties': z.string().describe('Endpoint for weapon properties'),
});
export type Resource = z.infer<typeof ResourceSchema>;
