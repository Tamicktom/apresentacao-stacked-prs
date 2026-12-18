# Stacked PRs no GitHub — Apresentação Interativa

Apresentação interativa em **React + TypeScript + Reveal.js** sobre **Stacked PRs no GitHub** (conceitos, fluxo de trabalho, `git rebase --update-refs`, code review, estratégias de merge e ecossistema), com estética inspirada no **GitHub Primer Dark**.

## Stack

- **Runtime / Gerenciador de pacotes:** [Bun](https://bun.sh/)
- **Build / Dev Server:** [Vite](https://vite.dev/) 8 + `@vitejs/plugin-react`
- **UI & Tipagem:** React 19 + TypeScript (`strict: true`)
- **Motor de Slides:** [Reveal.js](https://revealjs.com/) 6 + [`@revealjs/react`](https://revealjs.com/react/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) + componentes GitHub Primer Dark

## Pré-requisitos

- [Bun](https://bun.sh/) instalado (`>= 1.2`)

## Como executar

```bash
# Instalar dependências
bun install

# Iniciar servidor de desenvolvimento
bun run dev

# Verificar tipos TypeScript
bun run typecheck

# Gerar build de produção (typecheck + Vite)
bun run build

# Pré-visualizar o build de produção
bun run preview
```

## Atalhos da Apresentação

| Tecla | Ação |
|---|---|
| `←` / `→` | Slide horizontal anterior / próximo |
| `↑` / `↓` | Navegar pelos slides verticais de "Alternativas ao PR gigante" e "Card é árvore, stack é linha" |
| `Space` | Próximo slide (percorre slides verticais automaticamente) |
| `O` ou `Esc` | Alternar visão geral (Overview) |
| `S` | Janela do apresentador (notas, cronômetro e próximo slide) |
| `F` | Modo tela cheia |

## Conteúdo dos Slides

| # | Componente | Tipo | Tema |
|---:|---|---|---|
| 1 | `SlideCover` | Conceitual | Capa com a stack de exemplo |
| 2 | `SlideMonolithicProblem` | Conceitual | O problema do PR monolítico |
| 3 | `SlideAlternatives` | Vertical (`<Stack>`, 9 slides) | Alternativas ao PR gigante: visão geral + conceito e simulador de cada uma (`slides/alternatives/`) |
| 4 | `SlideWhatAreStackedPRs` | Conceitual | O que são Stacked PRs: cadeia de bases e benefícios |
| 5 | `SlideHowToSlice` | Conceitual | Como fatiar uma feature |
| 6 | `SlideBuildStackSim` | Interativo | **Simulador 1:** construindo uma stack passo a passo |
| 7 | `SlideCascadeRebase` | Conceitual | Atualizando a base: rebase em cascata e `--update-refs` |
| 8 | `SlideCascadeRebaseSim` | Interativo | **Simulador 2:** rebase em cascata |
| 9 | `SlideCodeReview` | Conceitual | Como fazer code review de stacked PRs |
| 10 | `SlideReviewerSim` | Interativo | **Simulador 3:** visão do revisor e o erro da base branch |
| 11 | `SlideMergeStrategy` | Conceitual | Como mergear sem quebrar a stack |
| 12 | `SlideMergeSim` | Interativo | **Simulador 4:** fluxo de merge |
| 13 | `SlideNativeStacks` | Conceitual | Stacked PRs nativos no GitHub e `gh stack` |
| 14 | `SlideManualVsNative` | Conceitual | Stack manual vs. stack nativa |
| 15 | `SlideEcosystem` | Conceitual | Ferramentas para Stacked PRs |
| 16 | `SlideCardsToStacks` | Vertical (`<Stack>`, 4 slides) | Card é árvore, stack é linha: de cards pai, filho e neto aos PRs + 3 simuladores (`slides/cards/`) |
| 17 | `SlideWhenNotToStack` | Conceitual | Custos e quando não usar |
| 18 | `SlideClosing` | Conceitual | Encerramento: lições, checklist do time e links |
| 19 | `SlideExampleStack` | Apêndice | A stack real deste repositório (PRs #1, #2 e #4) |

## Estrutura do Projeto

```text
apresentacao-stacked-prs/
├── index.html                                         # Entry HTML + Google Fonts (Inter e JetBrains Mono)
├── package.json
├── tsconfig.json
├── vite.config.ts
├── AGENTS.md                                          # Diretrizes técnicas para agentes de código
├── stacked_prs_no_github_apresenta_o_interativa.html  # Versão HTML original mantida para comparação
└── src/
    ├── main.tsx                                       # Entrada React e ordem de importação CSS
    ├── App.tsx                                        # Header fixo + <Deck> com os 19 slides, na ordem da apresentação
    ├── styles/
    │   ├── theme.css                                  # Tokens Tailwind v4 (@theme) da paleta gh-* e fontes
    │   └── primer.css                                 # Overrides do Reveal.js + classes Primer (@layer components)
    ├── data/
    │   ├── slides.ts                                  # Dados estáticos dos slides conceituais
    │   ├── cards.ts                                   # Cards pai, filho e neto com os 6 PRs do exemplo
    │   ├── exampleStack.ts                            # Stack real deste repositório (PRs #1, #2 e #4)
    │   └── simulators.ts                              # Dados e tipos dos simuladores interativos
    └── components/
        ├── RepoHeader.tsx                             # Barra superior estilo repositório do GitHub
        ├── icons/Octicons.tsx                         # Ícones Octicons em SVG tipados
        ├── ui/SlideHeader.tsx                         # Cabeçalho padrão dos slides conceituais
        └── slides/                                    # Um arquivo por slide; simuladores terminam em Sim
            ├── alternatives/                          # Simuladores das alternativas ao PR gigante
            └── cards/                                 # Simuladores de cards e stacks
```

## Guia Rápido para Manutenção

- **Adicionar ou reordenar slides:** Crie o componente em `src/components/slides/` retornando `<Slide>` (de `@revealjs/react`) e registre-o dentro de `<Deck>` em `src/App.tsx`. O nome é `Slide<Tema>.tsx` (com final `Sim` se for interativo), sem número: a ordem fica só no `App.tsx`.
- **Slides interativos:** Use `<Slide data-prevent-swipe="">` para evitar que gestos touch troquem o slide durante a interação e chame `event.currentTarget.blur()` nos cliques/changes para manter as teclas de navegação do Reveal.js funcionando.
- **Design System GitHub Primer:**
  - Cores customizadas vivem em `src/styles/theme.css` (`bg-gh-bg`, `bg-gh-card`, `bg-gh-canvasInset`, `text-gh-blue`, `border-gh-border`, etc., com suporte a modificadores de opacidade como `bg-gh-green/15`).
  - Componentes reutilizáveis (`.gh-box`, `.gh-box-subtle`, `.gh-box-header`, `.gh-btn*`, `.gh-segmented*`, `.gh-branch-ref`, `.gh-state-open`, `.gh-state-merged`, `.gh-pill`, `.gh-counter`) vivem em `@layer components` dentro de `src/styles/primer.css`.
- **Arquivo HTML de referência:** `stacked_prs_no_github_apresenta_o_interativa.html` é a versão estática original mantida no repositório para comparação visual e comportamental com a versão React + TypeScript.
