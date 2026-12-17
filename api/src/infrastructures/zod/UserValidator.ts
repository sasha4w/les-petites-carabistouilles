import * as z from "zod";
import { User } from "../../entities/User";
import type { IValidator } from "../../interfaces/IValidator";
import type { ValidationResult } from "../../interfaces/IValidator";

export const AddUserSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(255, "Name must be at most 255 characters"),
  mail: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(255, "Password must be at most 255 characters"),
});
export type AddUserInput = z.infer<typeof AddUserSchema>;

export class UserValidator implements IValidator<
  unknown,
  ValidationResult<User>
> {
  validate(input: unknown): ValidationResult<User> {
    const result = AddUserSchema.safeParse(input);

    if (!result.success) {
      return {
        success: false,
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      };
    }

    const { ...fields } = result.data;
    return {
      success: true,
      data: new User(fields),
    };
  }
}
