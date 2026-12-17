import type { Ad } from "../../entities/Ad";
import type { IAdRepository } from "../../interfaces/IAdRepository";
import type { DatabaseManager } from "./manager";
import { AdSchema } from "./AdSchema";

export class AdRepository implements IAdRepository {
  constructor(protected dbManager: DatabaseManager) {}

  async create(ad: Ad): Promise<Ad> {
    const repository = this.dbManager.getDataSource().getRepository(AdSchema);
    return repository.save(ad);
  }
}
