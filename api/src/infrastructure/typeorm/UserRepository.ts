import type { User } from "../../entities/User";
import type { IUserRepository } from "../../interfaces/IUserRepository";
import type { DatabaseManager } from "./manager";
import { UserSchema } from "./UserSchema";

export class UserRepository implements IUserRepository {
  constructor(protected dbManager: DatabaseManager) {}

  async findById(id: number): Promise<User | null> {
    const repository = this.dbManager.getDataSource().getRepository(UserSchema);
    return repository.findOneBy({ id });
  }
}
