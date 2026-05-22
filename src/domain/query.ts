import z from 'zod';

export const QuerySchema = z.object({
  index: z.string().describe('Unique identifier to query'),
});

export type Query = z.infer<typeof QuerySchema>;
