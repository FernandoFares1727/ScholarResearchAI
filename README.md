# ScholarResearch AI 📚✨

**ScholarResearch AI** é um assistente inteligente de revisão bibliográfica desenvolvido para simplificar a etapa mais trabalhosa da pesquisa acadêmica: o levantamento de referências.

Utilizando o poder da inteligência artificial (Google Gemini API), a plataforma analisa seu tema de pesquisa e entrega uma lista estruturada de artigos, livros e conferências relevantes, organizados por subtemas lógicos.

---

## 🚀 Funcionalidades Principais

- **Busca Inteligente**: Interpretação semântica do seu problema de pesquisa para encontrar referências contextualmente relevantes.
- **Agrupamento Automático**: Organização automática das referências em subtemas (ex: Fundamentos Teóricos, Metodologias, Estudos de Caso).
- **Exportação Flexível**: Baixe suas referências nos formatos **BibTeX** (.bib) e **CSV** (.csv).
- **Citação Rápida**: Botão para copiar a referência formatada em **ABNT** com um clique.
- **Modo Escuro**: Interface adaptativa para maior conforto visual durante longas horas de estudo.
- **Design Responsivo**: Experiência otimizada para desktops, tablets e smartphones.
- **Ética e Integridade**: Seção dedicada a orientar o uso responsável de IA no meio acadêmico.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend**: [React 18+](https://reactjs.org/) com [Vite](https://vitejs.dev/)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Animações**: [Motion](https://motion.dev/) (framer-motion)
- **Ícones**: [Lucide React](https://lucide.dev/)
- **IA**: [Google Gemini API](https://ai.google.dev/) (@google/genai)
- **Validação**: [Zod](https://zod.dev/)

---

## 📂 Estrutura do Projeto

O projeto segue princípios de **Clean Architecture** para garantir manutenibilidade:

- `src/components/`: Componentes de interface reutilizáveis.
- `src/services/`: Integração com APIs externas (Gemini).
- `src/useCases/`: Lógica de negócio isolada (Ordenação, Exportação, Validação).
- `src/context/`: Gerenciamento de estado global (Tema).
- `src/lib/`: Configurações e esquemas de validação.

---

## 📖 Como Usar

1. **Descreva seu tema**: Insira seu problema de pesquisa no formulário principal.
2. **Refine a busca**: (Opcional) Adicione contexto, palavras-chave, intervalo de anos e tipo de fonte.
3. **Analise os resultados**: Explore as referências agrupadas por subtemas.
4. **Exporte ou Copie**: Use os botões de exportação para levar os dados para o seu gerenciador bibliográfico ou copie a citação ABNT diretamente.

---

## ⚖️ Licença e Ética

Este projeto é de livre acesso ao público e foi desenvolvido como demonstração de habilidades em desenvolvimento Full-Stack e integração com IA. 

**Lembre-se**: Sempre verifique a fonte original das referências geradas pela IA para garantir a integridade do seu trabalho acadêmico.

---

Desenvolvido por Fernando Fares 
https://github.com/FernandoFares1727 🎓
