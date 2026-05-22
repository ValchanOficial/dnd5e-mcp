import z from 'zod';

export const MonsterSchema = z.object({
  index: z.string().describe('Unique identifier for the monster'),
  name: z.string().describe('Name of the monster'),
  size: z
    .string()
    .describe('Size category of the monster (e.g., Small, Medium, Large)'),
  type: z
    .string()
    .describe('Type of the monster (e.g., humanoid, beast, dragon)'),
  alignment: z
    .string()
    .describe('Alignment of the monster (e.g., lawful evil, chaotic good)'),
  armor_class: z
    .array(
      z.object({
        type: z
          .string()
          .describe('Type of armor class (e.g., natural, light armor)'),
        value: z.number().describe('Armor class value'),
      }),
    )
    .describe('List of armor classes for the monster'),
  hit_points: z.number().describe('Total hit points of the monster'),
  hit_dice: z
    .string()
    .describe('Hit dice formula for the monster (e.g., 2d8+4)'),
  hit_points_roll: z
    .string()
    .describe('Hit points roll formula for the monster (e.g., 2d8+4)'),
  speed: z
    .object({
      walk: z.string().describe('Walking speed of the monster (e.g., 30 ft.)'),
      swim: z.string().describe('Swimming speed of the monster (e.g., 30 ft.)'),
    })
    .describe('Movement speeds for the monster'),
  strength: z.number().describe('Strength ability score of the monster'),
  dexterity: z.number().describe('Dexterity ability score of the monster'),
  constitution: z
    .number()
    .describe('Constitution ability score of the monster'),
  intelligence: z
    .number()
    .describe('Intelligence ability score of the monster'),
  wisdom: z.number().describe('Wisdom ability score of the monster'),
  charisma: z.number().describe('Charisma ability score of the monster'),
  proficiencies: z
    .array(
      z.object({
        value: z.number().describe('Proficiency bonus value'),
        proficiency: z.object({
          index: z.string().describe('Unique identifier for the proficiency'),
          name: z.string().describe('Name of the proficiency'),
          url: z.string().describe('API endpoint for the proficiency'),
        }),
      }),
    )
    .describe('List of proficiencies for the monster'),
  damage_vulnerabilities: z
    .array(z.string())
    .describe('List of damage vulnerabilities for the monster'),
  damage_resistances: z
    .array(z.string())
    .describe('List of damage resistances for the monster'),
  damage_immunities: z
    .array(z.string())
    .describe('List of damage immunities for the monster'),
  condition_immunities: z
    .array(z.string())
    .describe('List of condition immunities for the monster'),
  senses: z
    .object({
      darkvision: z
        .string()
        .describe('Darkvision range of the monster (e.g., 60 ft.)'),
      passive_perception: z
        .number()
        .describe('Passive perception score of the monster'),
    })
    .describe('Senses of the monster'),
  languages: z.string().describe('Languages spoken by the monster'),
  challenge_rating: z.number().describe('Challenge rating of the monster'),
  proficiency_bonus: z.number().describe('Proficiency bonus of the monster'),
  xp: z
    .number()
    .describe('Experience points awarded for defeating the monster'),
  special_abilities: z
    .array(
      z.object({
        name: z.string().describe('Name of the special ability'),
        desc: z.string().describe('Description of the special ability'),
        damage: z
          .array(z.string())
          .describe('List of damage types associated with the ability'),
        dc: z
          .object({
            dc_type: z.object({
              index: z.string().describe('Unique identifier for the DC type'),
              name: z.string().describe('Name of the DC type'),
              url: z.string().describe('API endpoint for the DC type'),
            }),
            dc_value: z.number().describe('DC value for the ability'),
            success_type: z
              .string()
              .describe('Type of success for the DC (e.g., none, half)'),
          })
          .optional()
          .describe('DC information for the special ability, if applicable'),
        usage: z
          .object({
            type: z.string().describe('Type of usage limit (e.g., per day)'),
            times: z
              .number()
              .describe(
                'Number of times the ability can be used within the limit',
              ),
          })
          .optional()
          .describe('Usage information for the special ability, if applicable'),
      }),
    )
    .describe('List of special abilities for the monster'),
  actions: z
    .array(
      z.object({
        name: z.string().describe('Name of the action'),
        desc: z.string().describe('Description of the action'),
        attack_bonus: z
          .number()
          .optional()
          .describe('Attack bonus for the action, if applicable'),
        damage: z
          .array(z.string())
          .describe('List of damage types associated with the action'),
        dc: z
          .object({
            dc_type: z.object({
              index: z.string().describe('Unique identifier for the DC type'),
              name: z.string().describe('Name of the DC type'),
              url: z.string().describe('API endpoint for the DC type'),
            }),
            dc_value: z.number().describe('DC value for the action'),
            success_type: z
              .string()
              .describe('Type of success for the DC (e.g., none, half)'),
          })
          .optional()
          .describe('DC information for the action, if applicable'),
        usage: z
          .object({
            type: z.string().describe('Type of usage limit (e.g., per day)'),
            times: z
              .number()
              .describe(
                'Number of times the action can be used within the limit',
              ),
          })
          .optional()
          .describe('Usage information for the action, if applicable'),
        actions: z
          .array(z.string())
          .describe('List of sub-actions associated with the action'),
      }),
    )
    .describe('List of actions for the monster'),
  legendary_actions: z
    .array(
      z.object({
        name: z.string().describe('Name of the legendary action'),
        desc: z.string().describe('Description of the legendary action'),
        damage: z
          .array(z.string())
          .describe(
            'List of damage types associated with the legendary action',
          ),
      }),
    )
    .describe('List of legendary actions for the monster'),
  image: z.string().describe('URL of the monster image'),
  url: z.string().describe('API endpoint for the monster'),
  updated_at: z
    .string()
    .describe('Timestamp of the last update to the monster data'),
  forms: z.array(z.any()).describe('List of forms for the monster'),
  reactions: z.array(z.any()).describe('List of reactions for the monster'),
});

export type Monster = z.infer<typeof MonsterSchema>;

export const MonsterListSchema = z.object({
  count: z.number().describe('Total number of monsters available'),
  results: z
    .array(
      z.object({
        index: z.string().describe('Unique identifier for the monster'),
        name: z.string().describe('Name of the monster'),
        url: z.string().describe('API endpoint for the monster'),
      }),
    )
    .describe('List of monsters with basic information'),
});

export type MonsterList = z.infer<typeof MonsterListSchema>;
