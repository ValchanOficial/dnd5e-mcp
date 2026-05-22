import { Query } from '../domain/query.ts';
import { Race, RaceList } from '../domain/races.ts';
import { Resource } from '../domain/resource.ts';
import { DnDHttpClient } from '../infrastructure/dnd-http-client.ts';

export class DnDService {
  private readonly client: DnDHttpClient;

  constructor(baseUrl: string) {
    this.client = new DnDHttpClient(baseUrl);
  }

  async listResources(): Promise<Resource> {
    return this.client.listResources();
  }

  async listRaces(): Promise<RaceList> {
    return this.client.listRaces();
  }

  async findRace(query: Query): Promise<Race> {
    return this.client.findRace(query);
  }
}
