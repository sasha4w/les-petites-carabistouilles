import type { User } from "../entities/User";

export interface IUserRepository {
  findById(id: number): Promise<User | null>;
}
