import { generateReferences, SearchResponse } from "../services/geminiService";

export interface GetReferencesParams {
  problem: string;
  context: string;
  keywords: string;
  startYear: string;
  endYear: string;
  maxReferences: string;
  sourceType: string;
}

export class GetReferencesUseCase {
  async execute(params: GetReferencesParams): Promise<SearchResponse> {
    const { problem, context, keywords, startYear, endYear, maxReferences, sourceType } = params;
    
    // Business logic: calling the service
    try {
      return await generateReferences(
        problem,
        context,
        keywords,
        startYear,
        endYear,
        maxReferences,
        sourceType
      );
    } catch (error) {
      console.error("Error in GetReferencesUseCase:", error);
      throw new Error("Não conseguimos gerar as referências no momento. Verifique sua conexão ou tente descrever o tema de forma diferente.");
    }
  }
}
