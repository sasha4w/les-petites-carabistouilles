import type { User } from "../../entities";

export interface IUserRepository {
  findById(id: number): Promise<User | null>;
}
