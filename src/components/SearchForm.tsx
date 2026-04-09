import { Search, Send, Trash2, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";
import { ValidateSearchUseCase } from "../useCases/ValidateSearchUseCase";

const validateSearchUseCase = new ValidateSearchUseCase();

interface SearchFormProps {
  onSearch: (
    problem: string, 
    context: string, 
    keywords: string, 
    startYear: string, 
    endYear: string, 
    maxReferences: string,
    sourceType: string
  ) => void;
  onReset: () => void;
  isLoading: boolean;
}

export default function SearchForm({ onSearch, onReset, isLoading }: SearchFormProps) {
  const [problem, setProblem] = useState("");
  const [context, setContext] = useState("");
  const [keywords, setKeywords] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [maxReferences, setMaxReferences] = useState("20");
  const [sourceType, setSourceType] = useState("all");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = validateSearchUseCase.execute({
      problem,
      context,
      keywords,
      startYear,
      endYear,
      maxReferences,
      sourceType,
    });

    if (result.success && result.data) {
      onSearch(
        result.data.problem, 
        result.data.context || "", 
        result.data.keywords || "", 
        result.data.startYear || "", 
        result.data.endYear || "",
        result.data.maxReferences || "20",
        result.data.sourceType || "all"
      );
    } else if (result.errors) {
      setErrors(result.errors);
    }
  };

  const handleReset = () => {
    setProblem("");
    setContext("");
    setKeywords("");
    setStartYear("");
    setEndYear("");
    setMaxReferences("20");
    setSourceType("all");
    setErrors({});
    onReset();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-2xl md:rounded-3xl shadow-xl shadow-indigo-100/50 dark:shadow-none p-5 md:p-8 border border-indigo-50 dark:border-gray-800 transition-colors"
    >
      <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
        <div className="space-y-2">
          <label htmlFor="problem" className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="flex items-center gap-2">
              <Search size={16} className="text-indigo-600 dark:text-indigo-400" />
              Descrição do Problema de Pesquisa
            </span>
            {errors.problem && <span className="text-[10px] md:text-xs text-red-500 normal-case font-medium flex items-center gap-1"><AlertCircle size={12} /> {errors.problem}</span>}
          </label>
          <textarea
            id="problem"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Ex: Estou fazendo um trabalho sobre patologias em estruturas de concreto, com foco em fissuras causadas por retração térmica."
            className={`w-full min-h-[100px] md:min-h-[120px] p-3 md:p-4 bg-gray-50 dark:bg-gray-800/50 border ${errors.problem ? 'border-red-200 focus:ring-red-500' : 'border-gray-200 dark:border-gray-700 focus:ring-indigo-500'} rounded-xl md:rounded-2xl focus:ring-2 focus:border-transparent transition-all outline-none text-sm md:text-base text-gray-800 dark:text-gray-100 placeholder:text-gray-400`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          <div className="space-y-2">
            <label htmlFor="context" className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Contexto do Estudo (Opcional)
            </label>
            <input
              id="context"
              type="text"
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Ex: Edifícios residenciais..."
              className="w-full p-3 md:p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm md:text-base text-gray-800 dark:text-gray-100 placeholder:text-gray-400"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="keywords" className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Palavras-chave (Opcional)
            </label>
            <input
              id="keywords"
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="Ex: concreto, fissuração..."
              className="w-full p-3 md:p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm md:text-base text-gray-800 dark:text-gray-100 placeholder:text-gray-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          <div className="space-y-2">
            <label className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              Intervalo de Anos (Opcional)
              {(errors.startYear || errors.endYear) && <span className="text-[10px] md:text-xs text-red-500 normal-case font-medium flex items-center gap-1"><AlertCircle size={12} /> {errors.startYear || errors.endYear}</span>}
            </label>
            <div className="flex items-center gap-2 md:gap-4">
              <input
                type="number"
                value={startYear}
                onChange={(e) => setStartYear(e.target.value)}
                placeholder="Início"
                className={`w-full p-3 md:p-4 bg-gray-50 dark:bg-gray-800/50 border ${errors.startYear ? 'border-red-200' : 'border-gray-200 dark:border-gray-700'} rounded-xl md:rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm md:text-base text-gray-800 dark:text-gray-100 placeholder:text-gray-400`}
              />
              <span className="text-gray-400 dark:text-gray-500 font-bold text-xs md:text-sm">até</span>
              <input
                type="number"
                value={endYear}
                onChange={(e) => setEndYear(e.target.value)}
                placeholder="Fim"
                className={`w-full p-3 md:p-4 bg-gray-50 dark:bg-gray-800/50 border ${errors.endYear ? 'border-red-200' : 'border-gray-200 dark:border-gray-700'} rounded-xl md:rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm md:text-base text-gray-800 dark:text-gray-100 placeholder:text-gray-400`}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="maxReferences" className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              Limite de Referências (Máx: 70)
              {errors.maxReferences && <span className="text-[10px] md:text-xs text-red-500 normal-case font-medium flex items-center gap-1"><AlertCircle size={12} /> {errors.maxReferences}</span>}
            </label>
            <input
              id="maxReferences"
              type="number"
              min="1"
              max="70"
              value={maxReferences}
              onChange={(e) => {
                const val = e.target.value;
                if (val && parseInt(val) > 70) {
                  setMaxReferences("70");
                } else {
                  setMaxReferences(val);
                }
              }}
              placeholder="Ex: 20"
              className={`w-full p-3 md:p-4 bg-gray-50 dark:bg-gray-800/50 border ${errors.maxReferences ? 'border-red-200' : 'border-gray-200 dark:border-gray-700'} rounded-xl md:rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm md:text-base text-gray-800 dark:text-gray-100 placeholder:text-gray-400`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          <div className="space-y-2">
            <label htmlFor="sourceType" className="text-xs md:text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Tipo de Fonte (Opcional)
            </label>
            <select
              id="sourceType"
              value={sourceType}
              onChange={(e) => setSourceType(e.target.value)}
              className="w-full p-3 md:p-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl md:rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm md:text-base text-gray-800 dark:text-gray-100 font-medium"
            >
              <option value="all">Todas as fontes</option>
              <option value="article">Artigo Científico</option>
              <option value="book">Livro</option>
              <option value="conference">Conferência</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 md:gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-gray-600 dark:text-gray-400 font-medium hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors text-sm md:text-base"
          >
            <Trash2 size={18} />
            Limpar
          </button>
          <button
            type="submit"
            disabled={isLoading || !problem.trim()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20 text-sm md:text-base"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Send size={18} />
            )}
            Gerar Referências
          </button>
        </div>
      </form>
    </motion.div>
  );
}
