import { Reference } from "../services/geminiService";

export type SortOption = "year-desc" | "year-asc" | "title-asc" | "title-desc";

export class SortReferencesUseCase {
  execute(references: Reference[], option: SortOption): Reference[] {
    const sorted = [...references];

    switch (option) {
      case "year-desc":
        return sorted.sort((a, b) => parseInt(b.year) - parseInt(a.year));
      case "year-asc":
        return sorted.sort((a, b) => parseInt(a.year) - parseInt(b.year));
      case "title-asc":
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case "title-desc":
        return sorted.sort((a, b) => b.title.localeCompare(a.title));
      default:
        return sorted;
    }
  }
}
