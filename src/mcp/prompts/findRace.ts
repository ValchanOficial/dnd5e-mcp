import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { RaceListSchema } from '../../domain/races.ts';

export function registerFindRacePrompt(server: McpServer) {
  server.registerPrompt(
    'list_races',
    {
      description: 'List all available races in D&D 5e',
      argsSchema: RaceListSchema.shape,
    },
    (query) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: `Please find the races matching the following query using the get_race or list_races tool.\nQuery: ${JSON.stringify(query)}`,
          },
        },
      ],
    }),
  );
}
