import type { EntityManager } from "typeorm";
import type { Ad } from "../../entities";
import type { IAdRepository } from "../../interfaces/repositories";
import { TypeormAdEntity } from "./entities/TypeormAdEntity";

export class AdRepository implements IAdRepository {
  constructor(protected dbManager: EntityManager) {}

  async create(ad: Ad): Promise<Ad> {
    return this.dbManager.save(this.dbManager.create(TypeormAdEntity, ad));
  }
}
