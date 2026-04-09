import { BookOpen, Search, RefreshCcw, Download, ChevronDown, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Reference } from "../services/geminiService";
import { ExportReferencesUseCase } from "../useCases/ExportReferencesUseCase";
import { useTheme } from "../context/ThemeContext";

const exportReferencesUseCase = new ExportReferencesUseCase();

interface HeaderProps {
  onOpenHowItWorks: () => void;
  onOpenAbout: () => void;
  onOpenEthics: () => void;
  onReset: () => void;
  hasResults: boolean;
  references: Reference[];
}

export default function Header({ onOpenHowItWorks, onOpenAbout, onOpenEthics, onReset, hasResults, references }: HeaderProps) {
  const [isExportOpen, setIsExportOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleExport = (format: "csv" | "bibtex") => {
    if (format === "csv") {
      const content = exportReferencesUseCase.toCSV(references);
      exportReferencesUseCase.download(content, "referencias.csv", "text/csv");
    } else {
      const content = exportReferencesUseCase.toBibTeX(references);
      exportReferencesUseCase.download(content, "referencias.bib", "text/plain");
    }
    setIsExportOpen(false);
  };

  return (
    <header className="w-full py-6 px-4 border-b border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20">
            <BookOpen size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">ScholarResearch AI</h1>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-widest">Bibliographic Review Assistant</p>
          </div>
        </motion.div>
        
        <div className="flex items-center gap-4 md:gap-8">
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
            <button 
              onClick={onOpenHowItWorks}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
            >
              Como funciona
            </button>
            <button 
              onClick={onOpenEthics}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
            >
              Ética
            </button>
            <button 
              onClick={onOpenAbout}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
            >
              Sobre
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2.5 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
              title={theme === "light" ? "Ativar Modo Escuro" : "Ativar Modo Claro"}
            >
              <AnimatePresence mode="wait">
                {theme === "light" ? (
                  <motion.div
                    key="moon"
                    initial={{ rotate: -45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 45, opacity: 0 }}
                  >
                    <Moon size={20} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="sun"
                    initial={{ rotate: 45, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -45, opacity: 0 }}
                  >
                    <Sun size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            <AnimatePresence>
              {hasResults && (
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <motion.button
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      onClick={() => setIsExportOpen(!isExportOpen)}
                      className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-xl text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all shadow-sm"
                    >
                      <Download size={16} />
                      Exportar
                      <ChevronDown size={14} className={`transition-transform ${isExportOpen ? 'rotate-180' : ''}`} />
                    </motion.button>

                    <AnimatePresence>
                      {isExportOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-xl overflow-hidden z-50"
                        >
                          <button
                            onClick={() => handleExport("csv")}
                            className="w-full px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors border-b border-gray-50 dark:border-gray-700"
                          >
                            Formato CSV (.csv)
                          </button>
                          <button
                            onClick={() => handleExport("bibtex")}
                            className="w-full px-4 py-3 text-left text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                          >
                            Formato BibTeX (.bib)
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    onClick={onReset}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20"
                  >
                    <RefreshCcw size={16} />
                    Nova Pesquisa
                  </motion.button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
