import type { EntityManager } from "typeorm";
import type { User } from "../../entities";
import type { IUserRepository } from "../../interfaces/repositories";
import { TypeormUserEntity } from "./entities/TypeormUserEntity";

export class UserRepository implements IUserRepository {
  constructor(protected dbManager: EntityManager) {}

  async findById(id: number): Promise<User | null> {
    return this.dbManager.findOneBy(TypeormUserEntity, { id });
  }
  async create(user: User): Promise<User> {
    const newUser = this.dbManager.create(TypeormUserEntity, user);
    await this.dbManager.save(newUser);
    return newUser;
  }
}
