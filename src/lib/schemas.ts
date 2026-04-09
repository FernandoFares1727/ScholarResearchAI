import { z } from "zod";

export const searchSchema = z.object({
  problem: z.string().min(10, "A descrição do problema deve ser mais detalhada (mínimo 10 caracteres)."),
  context: z.string().optional(),
  keywords: z.string().optional(),
  startYear: z.string().refine((val) => {
    if (!val) return true;
    const year = parseInt(val);
    return year >= 1900 && year <= new Date().getFullYear();
  }, "O ano inicial deve estar entre 1900 e o ano atual.").optional(),
  endYear: z.string().refine((val) => {
    if (!val) return true;
    const year = parseInt(val);
    return year >= 1900 && year <= new Date().getFullYear() + 5;
  }, "O ano final deve ser um ano válido (entre 1900 e o futuro próximo).").optional(),
  maxReferences: z.string().refine((val) => {
    if (!val) return true;
    const num = parseInt(val);
    return num >= 1 && num <= 70;
  }, "O limite de referências deve estar entre 1 e 70 para garantir a qualidade.").optional(),
  sourceType: z.enum(["all", "article", "book", "conference"]).default("all"),
}).refine((data) => {
  if (data.startYear && data.endYear) {
    return parseInt(data.endYear) >= parseInt(data.startYear);
  }
  return true;
}, {
  message: "O ano final deve ser maior ou igual ao ano inicial. Por favor, corrija o intervalo.",
  path: ["endYear"],
});

export type SearchFormData = z.infer<typeof searchSchema>;
