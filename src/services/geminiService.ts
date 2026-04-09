import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface Reference {
  title: string;
  authors: string;
  year: string;
  source: string;
  summary: string;
  link: string;
  category: string;
}

export interface SearchResponse {
  query_interpretation: string;
  methodology: string;
  keywords: string[];
  references: Reference[];
}

export async function generateReferences(
  problem: string,
  context: string,
  keywords: string,
  startYear?: string,
  endYear?: string,
  maxReferences: string = "20",
  sourceType: string = "all"
): Promise<SearchResponse> {
  const yearInstruction = (startYear && endYear) 
    ? `Busque referências publicadas entre os anos ${startYear} e ${endYear}.`
    : `Priorize conteúdos recentes (últimos 5-10 anos), mas inclua clássicos se necessário.`;

  const sourceMap: Record<string, string> = {
    article: "artigos científicos",
    book: "livros acadêmicos",
    conference: "trabalhos de conferências",
    all: "artigos, livros, conferências e revisões sistemáticas"
  };

  const sourceInstruction = sourceType !== "all" 
    ? `Busque EXCLUSIVAMENTE referências do tipo: ${sourceMap[sourceType]}.`
    : `Busque referências acadêmicas variadas (${sourceMap.all}).`;

  const prompt = `
    Analise o seguinte tema de pesquisa e gere uma lista de referências bibliográficas acadêmicas relevantes.
    
    Problema de Pesquisa: ${problem}
    Contexto do Estudo: ${context}
    Palavras-chave sugeridas: ${keywords}
    
    Instruções:
    1. Analise o tema e identifique palavras-chave principais.
    2. Explique brevemente a metodologia de busca (quais parâmetros foram usados para seleção e exclusão das referências).
    3. Agrupe as referências em subtemas lógicos (ex: "Fundamentos Teóricos", "Estudos de Caso", "Metodologias Aplicadas", "Tendências Atuais").
    4. Atribua a cada referência uma categoria (campo 'category') baseada nesses subtemas.
    5. ${sourceInstruction}
    6. ${yearInstruction}
    7. Gere exatamente ${maxReferences} referências.
    8. Retorne APENAS o JSON estruturado conforme o esquema.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          query_interpretation: {
            type: Type.STRING,
            description: "Breve explicação do entendimento do tema",
          },
          methodology: {
            type: Type.STRING,
            description: "Explicação de como a pesquisa e a escolha das referências foram realizadas (parâmetros de seleção e exclusão)",
          },
          keywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Lista de palavras-chave identificadas",
          },
          references: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                authors: { type: Type.STRING },
                year: { type: Type.STRING },
                source: { type: Type.STRING },
                summary: { type: Type.STRING },
                link: { type: Type.STRING },
                category: { 
                  type: Type.STRING,
                  description: "Subtema ao qual a referência pertence (ex: Fundamentos Teóricos, Estudos de Caso, etc.)"
                },
              },
              required: ["title", "authors", "year", "source", "summary", "link", "category"],
            },
          },
        },
        required: ["query_interpretation", "methodology", "keywords", "references"],
      },
    },
  });

  if (!response.text) {
    throw new Error("A IA não retornou resultados válidos. Experimente ajustar os termos de busca ou palavras-chave.");
  }

  return JSON.parse(response.text) as SearchResponse;
}
