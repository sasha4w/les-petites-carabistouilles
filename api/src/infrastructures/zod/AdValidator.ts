import * as z from "zod";
import { Ad } from "../../entities/Ad";
import { User } from "../../entities/User";
import type { IValidator } from "../../interfaces/IValidator";
import type { ValidationResult } from "../../interfaces/IValidator";

export const AddAdSchema = z.object({
    title: z.string().min(1, "Title is required").max(255, "Title must be at most 255 characters"),
    description: z.string().min(1, "Description is required").max(500, "Description must be at most 500 characters"),
    userId: z.number().int().positive("User ID must be a positive integer"),
    price: z.number().int().positive("Price must be a positive integer"),
    quality: z.string().min(1, "Quality is required"),
    place: z.string().min(1, "Place is required"),
});

export type AddAdInput = z.infer<typeof AddAdSchema>;

export class AdValidator implements IValidator<unknown, ValidationResult<Ad>> {
  validate(input: unknown): ValidationResult<Ad> {
    const result = AddAdSchema.safeParse(input);

    if (!result.success) {
      return {
        success: false,
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      };
    }

    const { userId, ...fields } = result.data;
    return {
      success: true,
      data: new Ad({ ...fields, user: new User({ id: userId }) }),
    };
  }
}
