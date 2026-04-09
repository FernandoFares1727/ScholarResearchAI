import React, { useState } from "react";
import { ExternalLink, User, Calendar, BookOpen, Copy, Check, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Reference } from "../services/geminiService";
import { FormatReferenceABNTUseCase } from "../useCases/FormatReferenceABNTUseCase";

const formatReferenceABNTUseCase = new FormatReferenceABNTUseCase();

interface ReferenceCardProps {
  reference: Reference;
  index: number;
}

const ReferenceCard: React.FC<ReferenceCardProps> = ({ reference, index }) => {
  const [copied, setCopied] = useState(false);
  const currentYear = new Date().getFullYear();
  const isRecent = currentYear - parseInt(reference.year) <= 2;

  const handleCopy = async () => {
    const abnt = formatReferenceABNTUseCase.execute(reference);
    await navigator.clipboard.writeText(abnt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`group relative bg-white dark:bg-gray-900 p-5 md:p-6 rounded-2xl md:rounded-3xl border ${
        isRecent 
          ? "border-amber-200 dark:border-amber-900/50 shadow-amber-50 dark:shadow-none" 
          : "border-gray-100 dark:border-gray-800 shadow-sm"
      } hover:shadow-xl hover:shadow-indigo-100/50 dark:hover:shadow-none hover:border-indigo-100 dark:hover:border-indigo-500 transition-all duration-300 flex flex-col h-full`}
    >
      {isRecent && (
        <div className="absolute -top-3 left-6 px-3 py-1 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg shadow-amber-200 dark:shadow-none flex items-center gap-1 z-10">
          <Zap size={10} fill="currentColor" />
          Recente
        </div>
      )}
      <div className="flex-grow space-y-4">
        <div className="flex items-start justify-between gap-3 md:gap-4">
          <div className="space-y-1.5 md:space-y-2 flex-grow min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-block px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[9px] md:text-[10px] font-black uppercase tracking-wider rounded-md">
                {reference.category}
              </span>
            </div>
            <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors break-words">
              {reference.title}
            </h3>
          </div>
          <div className="flex flex-col gap-2 flex-shrink-0">
            <a
              href={reference.link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all hover:shadow-md hover:shadow-indigo-100 dark:hover:shadow-none hover:-translate-y-0.5 active:translate-y-0"
              title="Acessar obra"
            >
              <ExternalLink size={16} className="md:w-[18px] md:h-[18px]" />
            </a>
            <button
              onClick={handleCopy}
              className={`p-2 rounded-xl transition-all flex items-center justify-center relative hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 ${
                copied 
                  ? "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 shadow-green-100 dark:shadow-none" 
                  : "bg-gray-50 dark:bg-gray-800 text-gray-400 dark:text-gray-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 hover:shadow-indigo-100 dark:hover:shadow-none"
              }`}
              title="Copiar ABNT"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div
                    key="check"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                  >
                    <Check size={16} className="md:w-[18px] md:h-[18px]" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="copy"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                  >
                    <Copy size={16} className="md:w-[18px] md:h-[18px]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <div className="space-y-1.5 md:space-y-2">
          <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600 dark:text-gray-400">
            <User size={14} className="text-indigo-400 dark:text-indigo-500 flex-shrink-0" />
            <span className="font-medium truncate">{reference.authors}</span>
          </div>
          <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 dark:text-gray-500">
            <Calendar size={14} className="text-indigo-400 dark:text-indigo-500 flex-shrink-0" />
            <span>{reference.year}</span>
          </div>
          <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 dark:text-gray-500">
            <BookOpen size={14} className="text-indigo-400 dark:text-indigo-500 flex-shrink-0" />
            <span className="italic truncate">{reference.source}</span>
          </div>
        </div>

        <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3 md:line-clamp-4">
          {reference.summary}
        </p>
      </div>

      <div className="mt-5 md:mt-6 pt-4 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between">
        <span className="text-[9px] md:text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-widest">
          Ref #{index + 1}
        </span>
        <a
          href={reference.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] md:text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
        >
          Ver detalhes
          <ExternalLink size={12} />
        </a>
      </div>
    </motion.div>
  );
};

export default ReferenceCard;
