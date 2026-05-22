import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { DnDService } from '../../../application/dnd-service.ts';
import { QuerySchema } from '../../../domain/query.ts';
import { RaceSchema } from '../../../domain/races.ts';

export function registerGetRaceTool(
  server: McpServer,
  service: DnDService,
): void {
  server.registerTool(
    'get_race',
    {
      description: 'Find a race by index',
      inputSchema: QuerySchema,
      outputSchema: RaceSchema.shape,
    },
    async (query) => {
      try {
        const race = await service.findRace(query);
        return {
          content: [{ type: 'text', text: JSON.stringify(race, null, 2) }],
          structuredContent: { race },
        };
      } catch (err) {
        const message = `Failed to find race. Error: ${err instanceof Error ? err.message : String(err)}`;
        return {
          content: [{ type: 'text', text: message }],
          structuredContent: { isError: true, message },
        };
      }
    },
  );
}
