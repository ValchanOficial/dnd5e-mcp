import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { DnDService } from '../application/dnd-service.ts';
import { registerFindRacePrompt } from './prompts/findRace.ts';
import { registerGetRaceTool } from './tools/races/get-race.ts';
import { registerListRacesTool } from './tools/races/list-races.ts';

const BASE_URL = 'https://www.dnd5eapi.co/api/2014';
const service = new DnDService(BASE_URL);

export const server = new McpServer({
  name: '@valchanoficial/dnd5e-mcp',
  version: '0.0.1',
});

// Common
// registerGetAllResouceURLsTool(server, service);
// registerListAllAvailableResourcesByEndpointTool(server, service);
// registerFindResourcesPrompt(server);

// Character Data

// Class

// Class Resouce Lists

// Class Levels

// Equipment
// registerGetItemTool(server, service);
// registerGetCategoryTool(server, service);
// registerGetMagicItemTool(server, service);
// registerGetWeaponTool(server, service);

// Feats
// registerGetFeatTool(server, service);

// Features
// registerGetFeatureTool(server, service);

// Monsters
// registerListMonstersTool(server, service);
// registerGetMonsterTool(server, service);

// Races
registerListRacesTool(server, service);
registerGetRaceTool(server, service);
// registerGetSubracesTool(server, service);
// registerGetProficienciesTool(server, service);
// registerGetTraitsTool(server, service);
registerFindRacePrompt(server);

// Rules
// registerGetRuleSectionTool(server, service);
// registerGetRuleTool(server, service);

// Spells
// registerListSpellsTool(server, service);
// registerGetSpellTool(server, service);

// Subclasses

// Subraces

// Traits
// registerGetTraitTool(server, service);
