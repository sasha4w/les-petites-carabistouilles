import type { Ad } from "../../entities/Ad";
import type { IAdRepository } from "../../interfaces/IAdRepository";
import type { IUseCase } from "../../interfaces/IUseCase";
import type { IUserRepository } from "../../interfaces/IUserRepository";
import type { IValidator } from "../../interfaces/IValidator";
import type { ValidationError } from "../../interfaces/IValidator";
import type { ValidationResult } from "../../interfaces/IValidator";

export type CreateAdResult =
  | { success: true; ad: Ad }
  | { success: false; reason: "invalid"; errors: ValidationError[] }
  | { success: false; reason: "user_not_found" };

export class CreateAd implements IUseCase<unknown, CreateAdResult> {
  constructor(
    protected repository: IAdRepository,
    protected userRepository: IUserRepository,
    protected validator: IValidator<unknown, ValidationResult<Ad>>,
  ) {}

  async execute(input: unknown): Promise<CreateAdResult> {
    const validation = this.validator.validate(input);

    if (!validation.success) {
      return { success: false, reason: "invalid", errors: validation.errors };
    }

    const user = await this.userRepository.findById(validation.data.user.id);
    if (!user) {
      return { success: false, reason: "user_not_found" };
    }

    const ad = await this.repository.create(validation.data);
    return { success: true, ad };
  }
}
