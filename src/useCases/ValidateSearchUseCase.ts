import { searchSchema, SearchFormData } from "../lib/schemas";
import { z } from "zod";

export interface ValidationResult {
  success: boolean;
  data?: SearchFormData;
  errors?: Record<string, string>;
}

export class ValidateSearchUseCase {
  execute(data: any): ValidationResult {
    try {
      const validatedData = searchSchema.parse(data);
      return {
        success: true,
        data: validatedData,
      };
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        err.issues.forEach((issue) => {
          if (issue.path[0]) {
            fieldErrors[issue.path[0].toString()] = issue.message;
          }
        });
        return {
          success: false,
          errors: fieldErrors,
        };
      }
      return {
        success: false,
        errors: { _form: "Erro inesperado na validação." },
      };
    }
  }
}
