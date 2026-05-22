import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { DnDService } from '../../../application/dnd-service.ts';
import { RaceListSchema } from '../../../domain/races.ts';

export function registerListRacesTool(
  server: McpServer,
  service: DnDService,
): void {
  server.registerTool(
    'list_races',
    {
      description: 'List all races',
      inputSchema: {},
      outputSchema: RaceListSchema.shape,
    },
    async () => {
      try {
        const races = await service.listRaces();
        return {
          content: [{ type: 'text', text: JSON.stringify(races, null, 2) }],
          structuredContent: { races },
        };
      } catch (err) {
        const message = `Failed to list races. Error: ${err instanceof Error ? err.message : String(err)}`;
        return {
          content: [{ type: 'text', text: message }],
          structuredContent: { isError: true, message },
        };
      }
    },
  );
}
