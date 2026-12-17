import type { User } from "../../entities";
import type { IUserRepository } from "../../interfaces/repositories";
import type { DatabaseManager } from "./manager";
import { UserSchema } from "./UserSchema";

export class UserRepository implements IUserRepository {
  constructor(protected dbManager: DatabaseManager) {}

  async findById(id: number): Promise<User | null> {
    const repository = this.dbManager.getDataSource().getRepository(UserSchema);
    return repository.findOneBy({ id });
  }
}
