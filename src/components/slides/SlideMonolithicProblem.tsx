//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import { SlideHeader } from "../ui/SlideHeader";

type StackSlice = {
  label: string;
  added: number;
  removed: number;
  textClassName: string;
  barClassName: string;
};

const DB = { textClassName: "text-gh-green", barClassName: "bg-gh-green" };
const API = { textClassName: "text-gh-blue", barClassName: "bg-gh-blue" };
const UI = { textClassName: "text-gh-purple", barClassName: "bg-gh-purple" };

//* PRs #1 to #3 are the stack used by the simulators (src/data/simulators.ts)
const STACKS: readonly { label: string; prs: readonly StackSlice[] }[] = [
  {
    label: "Stack 1 (a dos próximos exemplos)",
    prs: [
      { label: "#1 DB pedidos", added: 140, removed: 0, ...DB },
      { label: "#2 API pedidos", added: 300, removed: 12, ...API },
      { label: "#3 UI formulário", added: 380, removed: 8, ...UI },
    ],
  },
  {
    label: "Stack 2 (depois da primeira)",
    prs: [
      { label: "#4 API frete e cupom", added: 370, removed: 24, ...API },
      { label: "#5 UI endereço", added: 400, removed: 18, ...UI },
      { label: "#6 UI pagamento", added: 390, removed: 22, ...UI },
    ],
  },
];

const ALL_PRS = STACKS.flatMap((stack) => stack.prs);
const TOTAL_ADDED = ALL_PRS.reduce((total, pr) => total + pr.added, 0);
const TOTAL_REMOVED = ALL_PRS.reduce((total, pr) => total + pr.removed, 0);

function formatLines(lines: number) {
  return lines.toLocaleString("pt-BR");
}

export function SlideMonolithicProblem() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="Contexto"
        title="O problema do PR monolítico"
        subtitle="Por que pull requests grandes reduzem a velocidade e a qualidade do code review."
      />

      <div className="grid grid-cols-2 gap-6">
        <div className="gh-box flex flex-col justify-between overflow-hidden">
          <div>
            <div className="gh-box-header flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-gh-red font-bold">✕</span>
                <div>
                  <h3 className="text-base font-semibold text-gh-text">PR gigante (monolítico)</h3>
                  <span className="gh-branch-ref gh-branch-ref-danger">
                    feat/checkout-completo → main
                  </span>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold">
                <span className="text-gh-green">+{formatLines(TOTAL_ADDED)}</span>{" "}
                <span className="text-gh-red">-{TOTAL_REMOVED}</span>
              </span>
            </div>

            <div className="p-5">
              <div className="bg-gh-card border border-gh-border rounded-md p-3 mb-4">
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-gh-muted">28 files changed (DB + API + UI)</span>
                  <span className="text-gh-red font-semibold">Sobrecarga</span>
                </div>
                <div className="w-full h-2.5 bg-gh-bg rounded-full overflow-hidden flex">
                  <div className="h-full bg-gh-red w-full" />
                </div>
              </div>

              <ul className="space-y-3 text-sm text-gh-text">
                <li className="flex items-start gap-2.5">
                  <span className="text-gh-red font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-gh-red">Review lento:</strong> ninguém tem uma tarde
                    livre; o PR fica dias parado na fila.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-gh-red font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-gh-red">Efeito &quot;LGTM&quot;:</strong> fadiga cognitiva
                    leva a aprovações superficiais e bugs em produção.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-gh-red font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-gh-red">Dev bloqueado:</strong> ou espera o review, ou
                    empilha mais código no mesmo PR.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="px-5 py-3 bg-gh-card border-t border-gh-border flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-mono text-gh-muted">
            <span>
              Tempo de review: <strong className="text-gh-red">dias (ilustrativo)</strong>
            </span>
            <span>
              Detecção de defeitos: <strong className="text-gh-red">baixa</strong>
            </span>
          </div>
        </div>

        <div className="gh-box flex flex-col justify-between overflow-hidden">
          <div>
            <div className="gh-box-header flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-gh-green font-bold">✓</span>
                <div>
                  <h3 className="text-base font-semibold text-gh-text">Stacked PRs (fatiados)</h3>
                  <span className="text-xs font-mono text-gh-muted">
                    a mesma feature em 6 PRs, até 400 linhas cada
                  </span>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold">
                <span className="text-gh-muted">total</span>{" "}
                <span className="text-gh-green">+{formatLines(TOTAL_ADDED)}</span>{" "}
                <span className="text-gh-red">-{TOTAL_REMOVED}</span>
              </span>
            </div>

            <div className="p-5">
              <div className="bg-gh-card border border-gh-border rounded-md p-3 mb-4 space-y-3">
                {STACKS.map((stack) => (
                  <div key={stack.label} className="space-y-1.5">
                    <div className="text-xs font-mono text-gh-muted">{stack.label}</div>
                    {stack.prs.map((pr) => (
                      <div key={pr.label} className="flex items-center gap-3 text-xs font-mono">
                        <span className={`w-44 whitespace-nowrap ${pr.textClassName}`}>{pr.label}</span>
                        <div className="flex-1 h-2 bg-gh-bg rounded-full overflow-hidden">
                          <div
                            className={`h-full ${pr.barClassName}`}
                            style={{ width: `${(pr.added / TOTAL_ADDED) * 100}%` }}
                          />
                        </div>
                        <span className="w-20 text-right">
                          <span className="text-gh-green">+{pr.added}</span>{" "}
                          <span className="text-gh-red">-{pr.removed}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <ul className="space-y-3 text-sm text-gh-text">
                <li className="flex items-start gap-2.5">
                  <span className="text-gh-green font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-gh-green">Reviews curtos:</strong> um diff pequeno e
                    focado cabe entre reuniões (ilustrativo).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-gh-green font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-gh-green">Feedback cedo:</strong> revisores apontam falhas
                    arquiteturais no PR #1, antes da UI.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-gh-green font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-gh-green">Trabalho contínuo:</strong> com o PR #1 aberto,
                    a branch do PR #2 nasce sobre ele e o fluxo segue.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="px-5 py-3 bg-gh-card border-t border-gh-border flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-mono text-gh-muted">
            <span>
              Tempo de review: <strong className="text-gh-green">minutos (ilustrativo)</strong>
            </span>
            <span>
              Detecção de defeitos: <strong className="text-gh-green">alta</strong>
            </span>
          </div>
        </div>
      </div>

      <aside className="notes">
        Os dois lados são a mesma feature: 1.980 linhas adicionadas e 84 removidas, em 28 arquivos. Mais
        da metade é UI (1.170 linhas). São duas stacks de 3 PRs em vez de uma de 6, porque pilha
        longa acumula conflito. A stack 1 (140 + 300 + 380 = 820) é a dos simuladores.{" "}
        Os tempos e a detecção de defeitos neste slide são ilustrativos, sem medição própria. Uma
        referência frequente é o estudo da SmartBear com dados da Cisco: a eficácia da revisão tende a
        cair em mudanças acima de cerca de 200 a 400 linhas. Trate esse limite como ordem de grandeza,
        não como regra fixa.
      </aside>
    </Slide>
  );
}
