import { Reference } from "../services/geminiService";

export class FormatReferenceABNTUseCase {
  execute(reference: Reference): string {
    // Formatação básica ABNT: AUTOR. Título. Fonte, Ano.
    const authors = reference.authors.toUpperCase();
    return `${authors}. ${reference.title}. ${reference.source}, ${reference.year}.`;
  }
}
