import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, BookOpen, AlertCircle, RefreshCcw, Sparkles, CheckCircle2, Lightbulb, ShieldCheck } from "lucide-react";
import Header from "./components/Header";
import SearchForm from "./components/SearchForm";
import ReferenceCard from "./components/ReferenceCard";
import Modal from "./components/Modal";
import { SearchResponse } from "./services/geminiService";
import { GetReferencesUseCase } from "./useCases/GetReferencesUseCase";
import { SortReferencesUseCase, SortOption } from "./useCases/SortReferencesUseCase";

const getReferencesUseCase = new GetReferencesUseCase();
const sortReferencesUseCase = new SortReferencesUseCase();

export default function App() {
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<"howItWorks" | "about" | "ethics" | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>("year-desc");

  const handleSearch = async (
    problem: string, 
    context: string, 
    keywords: string, 
    startYear: string, 
    endYear: string, 
    maxReferences: string,
    sourceType: string
  ) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getReferencesUseCase.execute({
        problem,
        context,
        keywords,
        startYear,
        endYear,
        maxReferences,
        sourceType
      });
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro inesperado.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setError(null);
  };

  const sortedReferences = results 
    ? sortReferencesUseCase.execute(results.references, sortOption)
    : [];

  const groupedReferences = sortedReferences.reduce((acc, ref) => {
    const category = ref.category || "Outros";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(ref);
    return acc;
  }, {} as Record<string, typeof sortedReferences>);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans text-gray-900 dark:text-gray-100 selection:bg-indigo-100 dark:selection:bg-indigo-900/50 selection:text-indigo-900 dark:selection:text-indigo-100 transition-colors">
      <Header 
        onOpenHowItWorks={() => setActiveModal("howItWorks")} 
        onOpenAbout={() => setActiveModal("about")} 
        onOpenEthics={() => setActiveModal("ethics")}
        onReset={handleReset}
        hasResults={!!results}
        references={results?.references || []}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* Hero Section */}
        <AnimatePresence mode="wait">
          {!results && (
            <motion.section 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-6 max-w-3xl mx-auto"
            >
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tight leading-tight"
              >
                Sua Revisão Bibliográfica <br />
                <span className="text-indigo-600 dark:text-indigo-400">Em Segundos.</span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-gray-600 dark:text-gray-400 font-medium"
              >
                Insira seu tema de pesquisa e deixe nossa inteligência artificial buscar as referências acadêmicas mais relevantes e confiáveis para o seu estudo.
              </motion.p>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Search Section */}
        <AnimatePresence>
          {!results && (
            <motion.section 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10"
            >
              <SearchForm onSearch={handleSearch} onReset={handleReset} isLoading={isLoading} />
            </motion.section>
          )}
        </AnimatePresence>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto p-6 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-3xl flex items-center gap-4 text-red-700 dark:text-red-400"
            >
              <AlertCircle className="flex-shrink-0" />
              <p className="font-semibold">{error}</p>
            </motion.div>
          )}

          {results && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="space-y-12"
            >
              <div className="max-w-4xl mx-auto space-y-6 text-center">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Interpretação do Tema</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{results.query_interpretation}</p>
                </div>

                <div className="space-y-2 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <h4 className="text-lg font-bold text-gray-800 dark:text-gray-200">Metodologia de Busca</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-500 leading-relaxed italic">
                    {results.methodology}
                  </p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-2 pt-4">
                  {results.keywords.map((kw, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 border-b border-gray-100 dark:border-gray-800">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                  {results.references.length} Referências Encontradas
                </h4>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Ordenar por:</span>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as SortOption)}
                    className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  >
                    <option value="year-desc">Ano (Mais Recentes)</option>
                    <option value="year-asc">Ano (Mais Antigos)</option>
                    <option value="title-asc">Título (A-Z)</option>
                    <option value="title-desc">Título (Z-A)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-16">
                {Object.entries(groupedReferences).map(([category, refs]) => (
                  <div key={category} className="space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="h-px flex-grow bg-gray-200 dark:bg-gray-800" />
                      <h3 className="text-xl font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl">
                        {category}
                      </h3>
                      <div className="h-px flex-grow bg-gray-200 dark:bg-gray-800" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {refs.map((ref, index) => (
                        <ReferenceCard key={`${ref.title}-${index}`} reference={ref} index={index} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 animate-pulse space-y-4">
                <div className="h-6 bg-gray-100 dark:bg-gray-800 rounded-lg w-3/4" />
                <div className="space-y-2">
                  <div className="h-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg w-1/2" />
                  <div className="h-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg w-1/3" />
                </div>
                <div className="h-20 bg-gray-50 dark:bg-gray-800/50 rounded-lg w-full" />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modals */}
      <Modal 
        isOpen={activeModal === "howItWorks"} 
        onClose={() => setActiveModal(null)} 
        title="Como Funciona"
      >
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Lightbulb size={24} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-gray-900 dark:text-white">1. Descreva seu tema</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Insira o problema de pesquisa, o contexto e algumas palavras-chave. Quanto mais detalhado, melhor será a busca da IA.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Sparkles size={24} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-gray-900 dark:text-white">2. IA em Ação</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Nossa inteligência artificial analisa seu tema e busca em bases de dados acadêmicas as referências mais relevantes dos últimos 5 a 10 anos.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <CheckCircle2 size={24} />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-gray-900 dark:text-white">3. Resultados Estruturados</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Você recebe uma lista organizada de artigos, livros e conferências, com resumos e links diretos para facilitar sua pesquisa.
              </p>
            </div>
          </div>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === "about"} 
        onClose={() => setActiveModal(null)} 
        title="Sobre o ScholarResearch AI"
      >
        <div className="space-y-6">
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            O <strong>ScholarResearch AI</strong> nasceu da necessidade de simplificar a etapa mais trabalhosa de qualquer trabalho acadêmico: o levantamento bibliográfico.
          </p>
          <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-400 font-bold">
              <ShieldCheck size={20} />
              Compromisso com a Qualidade
            </div>
            <ul className="space-y-2 text-sm text-indigo-900/70 dark:text-indigo-300/70">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                Fontes acadêmicas verificáveis
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                Foco em publicações recentes (5-10 anos)
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                Resumos objetivos e úteis
              </li>
            </ul>
          </div>
          <p className="text-gray-500 dark:text-gray-500 text-sm italic">
            Desenvolvido para auxiliar estudantes e pesquisadores na construção de bases teóricas sólidas de forma rápida e estruturada.
          </p>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === "ethics"} 
        onClose={() => setActiveModal(null)} 
        title="Uso Ético e Integridade"
      >
        <div className="space-y-8">
          <div className="p-6 bg-amber-50 dark:bg-amber-900/20 rounded-3xl border border-amber-100 dark:border-amber-900/30 space-y-4">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold">
              <AlertCircle size={20} />
              Aviso Importante
            </div>
            <p className="text-sm text-amber-900/70 dark:text-amber-300/70 leading-relaxed">
              Esta ferramenta utiliza Inteligência Artificial para auxiliar no levantamento bibliográfico. Embora busquemos a máxima precisão, a IA pode ocasionalmente gerar informações imprecisas ou links desatualizados.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <CheckCircle2 size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">Verificação Obrigatória</h4>
                <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed">
                  Sempre acesse o link original da obra para confirmar os dados, ler o conteúdo integral e garantir que a citação esteja correta.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <BookOpen size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">Citação de IA</h4>
                <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed">
                  Se você utilizar esta ferramenta para estruturar sua pesquisa, verifique as normas da sua instituição sobre como declarar o uso de assistentes de IA no seu trabalho.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <ShieldCheck size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">Anti-Plágio</h4>
                <p className="text-gray-600 dark:text-gray-400 text-xs leading-relaxed">
                  O ScholarResearch AI é um assistente de busca, não um gerador de texto final. Use as referências para construir seu próprio argumento e evitar plágio.
                </p>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-gray-400 dark:text-gray-500 italic">
            A integridade acadêmica é a base de toda ciência de qualidade.
          </p>
        </div>
      </Modal>

      <footer className="w-full py-12 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 mt-24 transition-colors">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-900 dark:bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <BookOpen size={18} />
            </div>
            <span className="font-bold text-gray-900 dark:text-white">ScholarResearch AI</span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            © 2026 ScholarResearch AI. Desenvolvido para fins acadêmicos.
          </p>
        </div>
      </footer>
    </div>
  );
}
