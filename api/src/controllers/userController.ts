import type { User } from "../entities";
import type {
  IAdRepository,
  IRequest,
  IResponse,
  IUserRepository,
  IValidator,
  ValidationResult,
} from "../interfaces";
import type { EntityManager } from "typeorm";
import { UserRepository } from "../infrastructures/typeorm/UserRepository";
import { UserValidator } from "../infrastructures/zod/UserValidator";
import { CreateUser } from "../use_cases/User";

export class UserController {
  protected userRepository: IUserRepository;
  protected userValidator: IValidator<unknown, ValidationResult<User>>;
  constructor(dbManager: EntityManager) {
    this.userRepository = new UserRepository(dbManager);
    this.userValidator = new UserValidator();
  }
  async createUser(req: IRequest): Promise<IResponse> {
    try {
      const createUser = new CreateUser(
        this.userRepository,
        this.userValidator,
      );
      const result = await createUser.execute(req.body);

      if (!result.success) {
        return {
          statusCode: 400,
          body: { message: "Invalid request body", errors: result.errors },
        };
      }

      const { user } = result;
      return {
        statusCode: 201,
        body: {
          id: user.id,
          name: user.name,
          mail: user.mail,
        },
      };
    } catch (error: unknown) {
      console.error("Erreur lors de la création de l'utilisateur", error);
      return { statusCode: 500, body: { message: "Erreur serveur" } };
    }
  }
}
