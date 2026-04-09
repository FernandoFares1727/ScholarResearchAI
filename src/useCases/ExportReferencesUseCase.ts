import { Reference } from "../services/geminiService";

export class ExportReferencesUseCase {
  toCSV(references: Reference[]): string {
    const headers = ["Título", "Autores", "Ano", "Fonte", "Categoria", "Resumo", "Link"];
    const rows = references.map(ref => [
      `"${ref.title.replace(/"/g, '""')}"`,
      `"${ref.authors.replace(/"/g, '""')}"`,
      ref.year,
      `"${ref.source.replace(/"/g, '""')}"`,
      `"${ref.category.replace(/"/g, '""')}"`,
      `"${ref.summary.replace(/"/g, '""')}"`,
      ref.link
    ]);

    return [headers.join(","), ...rows.map(row => row.join(","))].join("\n");
  }

  toBibTeX(references: Reference[]): string {
    return references.map((ref, index) => {
      const key = `ref${index + 1}_${ref.year}`;
      // Basic heuristic to determine entry type
      let type = "article";
      if (ref.source.toLowerCase().includes("livro") || ref.source.toLowerCase().includes("book")) {
        type = "book";
      } else if (ref.source.toLowerCase().includes("conferência") || ref.source.toLowerCase().includes("proceedings")) {
        type = "inproceedings";
      }

      return `@${type}{${key},
  title = {${ref.title}},
  author = {${ref.authors}},
  year = {${ref.year}},
  note = {${ref.source}},
  abstract = {${ref.summary}},
  url = {${ref.link}}
}`;
    }).join("\n\n");
  }

  download(content: string, fileName: string, contentType: string) {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  }
}
