import { Monster, MonsterList } from '../domain/monster.ts';
import { Query } from '../domain/query.ts';
import { Race, RaceList } from '../domain/races.ts';
import { Resource } from '../domain/resource.ts';
import { Trait } from '../domain/traits.ts';

export class DnDHttpClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async listResources(): Promise<Resource> {
    const res = await fetch(`${this.baseUrl}`);
    return res.json() as Promise<Resource>;
  }

  async listRaces(): Promise<RaceList> {
    const res = await fetch(`${this.baseUrl}/races`);
    return res.json() as Promise<RaceList>;
  }

  async findRace(query: Query): Promise<Race> {
    const res = await fetch(`${this.baseUrl}/races/${query.index}`);
    return res.json() as Promise<Race>;
  }

  async findTrait(query: Query): Promise<Trait> {
    const res = await fetch(`${this.baseUrl}/traits/${query.index}`);
    return res.json() as Promise<Trait>;
  }

  async listMonsters(): Promise<MonsterList> {
    const res = await fetch(`${this.baseUrl}/monsters`);
    return res.json() as Promise<MonsterList>;
  }

  async findMonster(query: Query): Promise<Monster> {
    const res = await fetch(`${this.baseUrl}/monsters/${query.index}`);
    return res.json() as Promise<Monster>;
  }
}
