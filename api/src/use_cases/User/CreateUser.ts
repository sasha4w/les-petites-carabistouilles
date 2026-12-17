import type { User } from "../../entities";
import type { IUserRepository } from "../../interfaces";
import type {
  IUseCase,
  IValidator,
  ValidationError,
  ValidationResult,
} from "../../interfaces";

export type CreateUserResult =
  | { success: true; user: User }
  | { success: false; reason: "invalid"; errors: ValidationError[] };

export class CreateUser implements IUseCase<unknown, CreateUserResult> {
  constructor(
    protected repository: IUserRepository,
    protected validator: IValidator<unknown, ValidationResult<User>>,
  ) {}

  async execute(input: unknown): Promise<CreateUserResult> {
    const validation = this.validator.validate(input);

    if (!validation.success) {
      return { success: false, reason: "invalid", errors: validation.errors };
    }

    const user = await this.repository.create(validation.data);
    return { success: true, user };
  }
}
