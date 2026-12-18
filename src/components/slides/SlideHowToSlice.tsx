//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import { BookIcon, CheckIcon, CodeIcon, GitBranchIcon } from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

type SliceRow = {
  readonly pr: string;
  readonly branch: string;
  readonly lines: string;
  readonly summary: string;
  readonly layers: readonly { readonly label: string; readonly className: string }[];
};

const HORIZONTAL_SLICES: readonly SliceRow[] = [
  {
    pr: "PR #1",
    branch: "feat/db",
    lines: "+140",
    summary: "Tabela orders",
    layers: [
      { label: "DB", className: "bg-gh-green/15 text-gh-green border-gh-green/40" },
    ],
  },
  {
    pr: "PR #2",
    branch: "feat/api",
    lines: "+300",
    summary: "POST /orders",
    layers: [
      { label: "API", className: "bg-gh-blue/15 text-gh-blue border-gh-blue/40" },
    ],
  },
  {
    pr: "PR #3",
    branch: "feat/ui",
    lines: "+380",
    summary: "CheckoutForm",
    layers: [
      { label: "UI", className: "bg-gh-purple/15 text-gh-purple border-gh-purple/40" },
    ],
  },
];

const VERTICAL_SLICES: readonly SliceRow[] = [
  {
    pr: "PR #1",
    branch: "refactor/totals",
    lines: "+120",
    summary: "Refactor preparatório",
    layers: [
      { label: "Prep", className: "bg-gh-card text-gh-muted border-gh-border" },
    ],
  },
  {
    pr: "PR #2",
    branch: "feat/checkout-mvp",
    lines: "+380",
    summary: "Fluxo mínimo ponta a ponta",
    layers: [
      { label: "DB", className: "bg-gh-green/15 text-gh-green border-gh-green/40" },
      { label: "API", className: "bg-gh-blue/15 text-gh-blue border-gh-blue/40" },
      { label: "UI", className: "bg-gh-purple/15 text-gh-purple border-gh-purple/40" },
    ],
  },
  {
    pr: "PR #3",
    branch: "feat/checkout-currency",
    lines: "+320",
    summary: "Multi-moeda e validações",
    layers: [
      { label: "DB", className: "bg-gh-green/15 text-gh-green border-gh-green/40" },
      { label: "API", className: "bg-gh-blue/15 text-gh-blue border-gh-blue/40" },
      { label: "UI", className: "bg-gh-purple/15 text-gh-purple border-gh-purple/40" },
    ],
  },
];

type SlicingRule = {
  readonly title: string;
  readonly description: string;
  readonly accentClass: string;
};

const SLICING_RULES: readonly SlicingRule[] = [
  {
    title: "Refactor antes da feature",
    description: "Separe reorganização de código no PR #1; facilita revisar o comportamento novo depois.",
    accentClass: "text-gh-blue",
  },
  {
    title: "Cada PR passa no CI sozinho",
    description: "Toda camada deve compilar e ter testes verdes sem depender do PR seguinte.",
    accentClass: "text-gh-green",
  },
  {
    title: "Descrição com o porquê",
    description: "Explique a motivação da camada e inclua o link para o próximo PR da stack.",
    accentClass: "text-gh-purple",
  },
  {
    title: "Um propósito, porte enxuto",
    description: "Mire em poucas centenas de linhas por PR, com escopo claro para uma leitura rápida.",
    accentClass: "text-gh-yellow",
  },
];

function SliceStackRow(props: { slice: SliceRow }) {
  return (
    <div className="bg-gh-card border border-gh-border rounded-md px-3 py-2 flex items-center justify-between gap-2">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold text-gh-text shrink-0">
            {props.slice.pr}
          </span>
          <span className="gh-branch-ref truncate">{props.slice.branch}</span>
          <span className="font-mono text-xs text-gh-green shrink-0">{props.slice.lines}</span>
        </div>
        <div className="text-sm text-gh-muted mt-0.5 truncate">{props.slice.summary}</div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {props.slice.layers.map((layer) => (
          <span key={layer.label} className={`gh-pill border font-mono ${layer.className}`}>
            {layer.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SlideHowToSlice() {
  return (
    <Slide>
      <SlideHeader
        className="mb-4"
        eyebrow="Fatiamento"
        eyebrowColorClass="text-gh-green"
        title="Como fatiar uma feature"
        subtitle="Os comandos do Git são a parte simples; saber onde cortar cada PR é o que define a qualidade do review."
      />

      <div className="grid grid-cols-2 gap-5 mb-4">
        <div className="gh-box overflow-hidden flex flex-col justify-between">
          <div>
            <div className="gh-box-header flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-gh-text">
                <CodeIcon size={15} className="text-gh-yellow shrink-0" />
                <span>Fatiamento horizontal (camadas)</span>
              </div>
              <span className="gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/40 font-mono">
                Exemplo didático
              </span>
            </div>

            <div className="p-4 space-y-2">
              {HORIZONTAL_SLICES.map((slice) => (
                <SliceStackRow key={slice.pr} slice={slice} />
              ))}
            </div>
          </div>

          <div className="px-4 py-2.5 bg-gh-card border-t border-gh-border text-sm text-gh-muted">
            <strong className="text-gh-yellow">Limite:</strong> quem revisa só o schema no PR #1 não
            vê por que cada coluna existe.
          </div>
        </div>

        <div className="gh-box border-gh-green/50 overflow-hidden flex flex-col justify-between">
          <div>
            <div className="gh-box-header flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-gh-text">
                <GitBranchIcon size={15} fill="currentColor" className="text-gh-green shrink-0" />
                <span>Fatiamento vertical (comportamento)</span>
              </div>
              <span className="gh-pill bg-gh-green/15 text-gh-green border border-gh-green/40 font-mono">
                Preferível
              </span>
            </div>

            <div className="p-4 space-y-2">
              {VERTICAL_SLICES.map((slice) => (
                <SliceStackRow key={slice.pr} slice={slice} />
              ))}
            </div>
          </div>

          <div className="px-4 py-2.5 bg-gh-card border-t border-gh-border text-sm text-gh-muted">
            <strong className="text-gh-green">Ganho:</strong> um corte fino ponta a ponta primeiro,
            depois extensões — cada PR se justifica sozinho.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {SLICING_RULES.map((rule, index) => (
          <div key={rule.title} className="gh-box-subtle p-3.5">
            <div className="flex items-center gap-2 mb-1.5">
              {index === 2 ? (
                <BookIcon size={14} className={`${rule.accentClass} shrink-0`} />
              ) : (
                <CheckIcon size={14} className={`${rule.accentClass} shrink-0`} />
              )}
              <h3 className={`text-sm font-semibold ${rule.accentClass}`}>{rule.title}</h3>
            </div>
            <p className="text-sm text-gh-muted leading-snug">{rule.description}</p>
          </div>
        ))}
      </div>

      <aside className="notes">
        <p>
          Ao longo da apresentação usamos o exemplo do checkout dividido em DB, API e UI porque ele é
          fácil de visualizar. Mas vale uma ressalva importante: esse corte é um fatiamento
          horizontal, por camada técnica, e nem sempre é o melhor jeito de dividir uma feature real.
        </p>
        <p>
          O problema do fatiamento horizontal é a falta de contexto na base: quando um revisor abre o
          PR #1 com a tabela orders, ele vê colunas e índices sem saber exatamente qual fluxo de
          negócio consome cada campo. Isso costuma gerar comentários especulativos ou aprovações no
          escuro.
        </p>
        <p>
          Sempre que possível, prefira fatiamento vertical. No mesmo exemplo de checkout: o PR #1 faz
          um refactor preparatório puro, sem mudar comportamento; o PR #2 entrega uma fatia fina
          ponta a ponta — tabela mínima, endpoint simples e formulário básico funcionando juntos; e o
          PR #3 estende esse fluxo com multi-moeda, cupons ou validações extras. Assim, cada PR
          entrega algo compreensível e testável por si só.
        </p>
        <p>
          Quatro critérios práticos ajudam a avaliar se o corte ficou bom. Primeiro: separe refactors
          preparatórios da mudança de comportamento, porque revisar código movido junto com regra nova
          esconde bugs. Segundo: cada PR precisa compilar e passar no CI isoladamente — não deixe um
          PR quebrado esperando o seguinte consertar. Terceiro: use a descrição do PR para explicar o
          porquê da decisão e linkar a camada seguinte, principalmente quando o corte horizontal for
          inevitável. Quarto: mantenha um único propósito por PR e um teto prático de poucas centenas
          de linhas; empilhar por empilhar não ajuda se cada fatia continuar grande ou sem coesão.
        </p>
      </aside>
    </Slide>
  );
}
