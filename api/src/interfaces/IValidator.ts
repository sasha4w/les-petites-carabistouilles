export type ValidationError = { field: string; message: string };

export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; errors: ValidationError[] };

export interface IValidator<TInput, TOutput> {
  validate(input: TInput): TOutput;
}
