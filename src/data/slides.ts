//* Cover

type CoverStackItem = {
  label: string;
  className: string;
};

export const COVER_STACK_ITEMS: readonly CoverStackItem[] = [
  { label: "feat/db → main", className: "gh-branch-ref" },
  { label: "feat/api → feat/db", className: "gh-branch-ref" },
  { label: "feat/ui → feat/api", className: "gh-branch-ref" },
  {
    label: "Git 2.38+ --update-refs",
    className: "px-2 py-0.5 rounded-md bg-gh-card border border-gh-border text-gh-muted",
  },
];

//* Benefits (SlideWhatAreStackedPRs)

export type TextSegment = {
  text: string;
  className?: string;
};

export type StackedBenefitIcon = "zap" | "search" | "stack" | "shield";

type StackedBenefit = {
  icon: StackedBenefitIcon;
  title: string;
  titleClassName: string;
  description: readonly TextSegment[];
};

export const STACKED_BENEFITS: readonly StackedBenefit[] = [
  {
    icon: "zap",
    title: "Fluxo contínuo",
    titleClassName: "text-gh-blue font-semibold text-sm",
    description: [
      {
        text: "Continue construindo a próxima camada sem esperar a revisão anterior.",
      },
    ],
  },
  {
    icon: "search",
    title: "Diffs focados",
    titleClassName: "text-gh-green font-semibold text-sm",
    description: [
      {
        text: "Cada PR tem um único propósito lógico, facilitando revisões mais profundas.",
      },
    ],
  },
  {
    icon: "stack",
    title: "Entrega incremental",
    titleClassName: "text-gh-purple font-semibold text-sm",
    description: [
      {
        text: "Adie o merge enquanto o desenho muda ou integre a base quando estiver estável.",
      },
    ],
  },
  {
    icon: "shield",
    title: "Reverts menores",
    titleClassName: "text-gh-yellow font-semibold text-sm",
    description: [
      {
        text: "Reverter um PR pequeno é simples, mas exige atenção às camadas acima.",
      },
    ],
  },
];

//* Tools (SlideEcosystem)

export type EcosystemToolIcon =
  | "octocat"
  | "branch"
  | "pr-merged"
  | "code"
  | "pr-open"
  | "book";

type EcosystemTool = {
  icon: EcosystemToolIcon;
  iconClassName: string;
  badgeLabel: string;
  badgeClassName: string;
  name: string;
  command: string;
  description: string;
  footerLabel: string;
  footerClassName: string;
};

export const ECOSYSTEM_TOOLS: readonly EcosystemTool[] = [
  {
    icon: "octocat",
    iconClassName: "text-gh-green",
    badgeLabel: "GitHub nativo",
    badgeClassName: "gh-pill bg-gh-green/15 text-gh-green border border-gh-green/40 font-mono",
    name: "gh stack",
    command: "gh stack submit / sync",
    description:
      "Extensão oficial do GitHub. Mapa da stack, merge atômico e regras contra a base.",
    footerLabel: "Padrão recomendado no GitHub",
    footerClassName: "text-gh-green",
  },
  {
    icon: "branch",
    iconClassName: "text-gh-text",
    badgeLabel: "Sem extras",
    badgeClassName: "gh-pill bg-gh-bg text-gh-text border border-gh-border font-mono",
    name: "Git puro",
    command: "rebase.updateRefs",
    description:
      "Sem dependências extras. Funciona com Git 2.38+ em qualquer plataforma.",
    footerLabel: "Útil para stacks curtas e fundamentos",
    footerClassName: "text-gh-text",
  },
  {
    icon: "pr-merged",
    iconClassName: "text-gh-purple",
    badgeLabel: "CLI + web",
    badgeClassName: "gh-pill bg-gh-purple/15 text-gh-purple border border-gh-purple/40 font-mono",
    name: "Graphite (Cursor)",
    command: "gt create / gt submit",
    description:
      "Adquirido pelo Cursor (dez/2025), segue independente. Dashboard de review e merge queue.",
    footerLabel: "Plataforma gerenciada para times",
    footerClassName: "text-gh-purple",
  },
  {
    icon: "code",
    iconClassName: "text-gh-blue",
    badgeLabel: "Open source",
    badgeClassName: "gh-pill bg-gh-blue/15 text-gh-blue border border-gh-blue/40 font-mono",
    name: "git-spice",
    command: "gs stack submit",
    description:
      "CLI open source em Go. Gera navegação nos PRs no GitHub e no GitLab.",
    footerLabel: "Alternativa OSS multiplataforma",
    footerClassName: "text-gh-blue",
  },
  {
    icon: "pr-open",
    iconClassName: "text-gh-muted",
    badgeLabel: "Commit = PR",
    badgeClassName: "gh-pill bg-gh-bg text-gh-muted border border-gh-border font-mono",
    name: "Sapling · ghstack / spr",
    command: "sl pr submit · 1 commit = 1 PR",
    description:
      "Sapling (Meta) integra com GitHub; ghstack e spr seguem 1 commit = 1 PR.",
    footerLabel: "Fluxo centrado em commits",
    footerClassName: "text-gh-muted",
  },
  {
    icon: "book",
    iconClassName: "text-gh-yellow",
    badgeLabel: "VCS",
    badgeClassName: "gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/40 font-mono",
    name: "Jujutsu (jj)",
    command: "jj new / jj squash",
    description:
      "Compatível com Git. Faz rebase automático de descendentes por design.",
    footerLabel: "Rebase implícito na arquitetura",
    footerClassName: "text-gh-yellow",
  },
];

//* Alternatives to a giant PR (SlideAlternatives: overview + one concept and one simulator each)

export type HistoricalWorkaroundId =
  | "epic-branch"
  | "sequential-prs"
  | "patch-series"
  | "feature-flags";

export type HistoricalWorkaroundIcon = "branch" | "clock" | "commit" | "sliders";

type HistoricalWorkaround = {
  id: HistoricalWorkaroundId;
  simShortTitle: string;
  icon: HistoricalWorkaroundIcon;
  iconClassName: string;
  title: string;
  shortTitle: string;
  shortSummary: string;
  badgeLabel: string;
  badgeClassName: string;
  accentBorderClassName: string;
  pattern: string;
  patternCaption: string;
  howItWorked: readonly string[];
  painPoints: readonly string[];
};

export const HISTORICAL_WORKAROUNDS: readonly HistoricalWorkaround[] = [
  {
    id: "epic-branch",
    simShortTitle: "Simulador de branch de integração",
    icon: "branch",
    iconClassName: "text-gh-purple",
    title: 'Branch de integração ("epic branch")',
    shortTitle: "Epic branch",
    shortSummary: "Sub-PRs entram em uma branch longa da feature antes da main.",
    badgeLabel: "Long-lived",
    badgeClassName: "gh-pill bg-gh-purple/15 text-gh-purple border border-gh-purple/40 font-mono",
    accentBorderClassName: "border-gh-purple/50",
    pattern: "feat/db  +  feat/api  +  feat/ui  →  epic/checkout  →  main",
    patternCaption: "A branch intermediária acumula toda a feature durante dias ou semanas.",
    howItWorked: [
      "O time cria uma branch epic/checkout saindo da main.",
      "Cada camada (DB, API, UI) abre um PR pequeno apontando para a epic.",
      "Só no final da sprint um PR único integra epic/checkout → main.",
    ],
    painPoints: [
      "Drift pesado contra a main: conflitos recorrentes a cada atualização.",
      "O merge final continua sendo um big bang arriscado para produção.",
      "Código já aprovado fica parado sem entrega contínua.",
    ],
  },
  {
    id: "sequential-prs",
    simShortTitle: "Simulador de PRs em série",
    icon: "clock",
    iconClassName: "text-gh-yellow",
    title: 'PRs em série ("esperar o merge")',
    shortTitle: "PRs em série",
    shortSummary: "Abrir PR #1 e esperar aprovar e mergear antes de começar o PR #2.",
    badgeLabel: "Sequencial",
    badgeClassName: "gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/40 font-mono",
    accentBorderClassName: "border-gh-yellow/50",
    pattern: "PR #1 (feat/db) → review + merge → PR #2 (feat/api) → review + merge → PR #3",
    patternCaption: "PRs pequenos e limpos na main, mas estritamente bloqueados em fila.",
    howItWorked: [
      "Abre o PR #1 pequeno direto para a main e aguarda CI + aprovação.",
      "Somente depois do merge puxa a main atualizada e começa o PR #2.",
      "Mantém o histórico simples sem precisar gerenciar dependências entre branches.",
    ],
    painPoints: [
      "Cada ciclo de review vira tempo ocioso ou troca de contexto constante.",
      "Uma feature de 3 camadas leva dias extras só em espera de fila.",
      "Na prática, o dev acaba codando rascunhos locais que divergem do PR #1.",
    ],
  },
  {
    id: "patch-series",
    simShortTitle: "Simulador de patch series no GitHub",
    icon: "commit",
    iconClassName: "text-gh-blue",
    title: "Patch series e revisão commit a commit",
    shortTitle: "Commit a commit",
    shortSummary: "Vários commits ordenados em um único PR. O kernel Linux ainda revisa assim.",
    badgeLabel: "Commit-centric",
    badgeClassName: "gh-pill bg-gh-blue/15 text-gh-blue border border-gh-blue/40 font-mono",
    accentBorderClassName: "border-gh-blue/50",
    pattern: "[PATCH 1/3] db  →  [PATCH 2/3] api  →  [PATCH 3/3] ui   (Linux • Gerrit • Phabricator)",
    patternCaption: "O kernel Linux, o Gerrit e o Phabricator ainda revisam commit a commit, fora do modelo de 1 PR por branch.",
    howItWorked: [
      "No kernel Linux, no Gerrit e no Phabricator (Meta), cada commit é uma unidade própria de review.",
      "No GitHub, o autor abre um único PR grande com commits organizados e pede para revisar um por um.",
      "Funciona bem como narrativa lógica enquanto ninguém pede mudanças no meio da pilha.",
    ],
    painPoints: [
      "O GitHub foi desenhado para 1 branch = 1 PR: o diff principal mistura todas as camadas.",
      "Rebases e commits de fixup facilmente quebram threads de comentários antigos.",
      "Não permite aprovar e mergear a camada 1 separadamente da camada 3.",
    ],
  },
  {
    id: "feature-flags",
    simShortTitle: "Simulador de feature flags na main",
    icon: "sliders",
    iconClassName: "text-gh-green",
    title: "Feature flags e código parcial na main",
    shortTitle: "Trunk e flags",
    shortSummary: "Mergear peças pequenas inativas direto na main atrás de feature flags.",
    badgeLabel: "Trunk-based",
    badgeClassName: "gh-pill bg-gh-green/15 text-gh-green border border-gh-green/40 font-mono",
    accentBorderClassName: "border-gh-green/50",
    pattern: "PR #1 (schema) → main   •   PR #2 (endpoint) → main   •   if (flags.newCheckout)",
    patternCaption: "Trunk-based development com feature flags, complementar aos stacked PRs.",
    howItWorked: [
      "Fatia a feature em PRs independentes que entram direto na main sem ativar o fluxo.",
      "Migrations, contratos e endpoints vão para produção escondidos por uma flag.",
      "Entrega contínua real e rollbacks instantâneos desligando a flag.",
    ],
    painPoints: [
      "Difícil quando o PR #2 depende de ajustes de contrato ainda em debate no PR #1.",
      "Exige disciplina extra para não acumular código morto e flags antigas.",
      "Quando uma mudança ainda é exploratória, esperar mergear cada peça ainda trava o fluxo.",
    ],
  },
];
