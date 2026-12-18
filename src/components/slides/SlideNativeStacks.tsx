//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import {
  CheckIcon,
  CodeIcon,
  GitBranchIcon,
  OctocatIcon,
  PrOpenIcon,
} from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

const NATIVE_STACK_PREVIEW = [
  {
    number: "#101",
    title: "feat: schema do banco",
    refs: "feat/db → main",
    statusLabel: "Aprovado",
    statusClassName: "gh-pill bg-gh-green/15 text-gh-green border border-gh-green/40",
    active: false,
  },
  {
    number: "#102",
    title: "feat: endpoint de checkout",
    refs: "feat/api → feat/db",
    statusLabel: "Camada atual",
    statusClassName: "gh-pill bg-gh-blue/15 text-gh-blue border border-gh-blue/40",
    active: true,
  },
  {
    number: "#103",
    title: "feat: tela de checkout",
    refs: "feat/ui → feat/api",
    statusLabel: "Em revisão",
    statusClassName: "gh-pill bg-gh-bg text-gh-muted border border-gh-border",
    active: false,
  },
] as const;

const NATIVE_CAPABILITIES = [
  {
    title: "Merge atômico",
    accentClassName: "text-gh-purple",
    text: "Mergear um PR inclui os de baixo; os de cima são rebaseados para a base.",
  },
  {
    title: "Regras e CI contra a base",
    accentClassName: "text-gh-blue",
    text: "Reviews, checks, CODEOWNERS e workflows de main rodam em cada PR.",
  },
  {
    title: "Aprovações preservadas",
    accentClassName: "text-gh-green",
    text: "Rebase sem mudar o diff mantém aprovações mesmo com dismiss stale ativo.",
  },
  {
    title: "Merge queue integrada",
    accentClassName: "text-gh-text",
    text: "A stack entra junta na fila (limite pode crescer até 50% para mantê-la inteira).",
  },
] as const;

const NATIVE_LIMITATIONS = [
  {
    label: "Mesmo repositório",
    detail: "sem stacks entre forks.",
  },
  {
    label: "Sem GitHub Desktop",
    detail: "web, API ou extensão gh stack.",
  },
  {
    label: "Histórico linear",
    detail: "use gh stack rebase + push ou Rebase stack.",
  },
  {
    label: "Bypass e auto-merge",
    detail: "bypass só na base; auto-merge exige camadas abaixo prontas.",
  },
] as const;

export function SlideNativeStacks() {
  return (
    <Slide>
      <SlideHeader
        className="mb-4"
        eyebrow="GitHub nativo"
        eyebrowColorClass="text-gh-green"
        title="O jeito nativo hoje: Stacked PRs no GitHub"
        subtitle="Suporte integrado na interface web, na API e na extensão oficial gh stack. Disponível para todos desde outubro de 2026."
      />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-7 gh-box overflow-hidden flex flex-col justify-between">
          <div>
            <div className="gh-box-header flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-gh-text">
                <OctocatIcon size={15} fill="currentColor" className="text-gh-text" />
                <span>Interface, merge e governança</span>
              </div>
              <span className="gh-pill bg-gh-green/15 text-gh-green border border-gh-green/40 font-mono">
                GA • out/2026
              </span>
            </div>

            <div className="p-3.5 space-y-3">
              <div className="gh-box-subtle overflow-hidden">
                <div className="px-3 py-2 border-b border-gh-border flex items-center justify-between text-xs">
                  <span className="font-semibold text-gh-text flex items-center gap-1.5">
                    <GitBranchIcon size={13} fill="currentColor" className="text-gh-blue" />
                    Mapa da stack no merge box (2/3)
                  </span>
                  <span className="font-mono text-xs text-gh-muted">
                    Diff isolado por camada
                  </span>
                </div>
                <div className="divide-y divide-gh-border">
                  {NATIVE_STACK_PREVIEW.map((layer) => (
                    <div
                      key={layer.number}
                      className={`px-3 py-2 flex items-center justify-between gap-2 text-xs ${
                        layer.active ? "bg-gh-blue/10" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <PrOpenIcon
                          size={13}
                          className={layer.active ? "text-gh-blue shrink-0" : "text-gh-green shrink-0"}
                        />
                        <span className="font-mono text-gh-muted shrink-0">{layer.number}</span>
                        <span className="text-gh-text font-medium truncate">{layer.title}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="gh-branch-ref">{layer.refs}</span>
                        <span className={layer.statusClassName}>{layer.statusLabel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {NATIVE_CAPABILITIES.map((item) => (
                  <div key={item.title} className="gh-box-subtle p-3">
                    <div className={`text-sm font-semibold mb-1 ${item.accentClassName}`}>
                      {item.title}
                    </div>
                    <p className="text-sm text-gh-muted leading-snug">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-3.5">
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-gh-text">
                <CodeIcon size={14} className="text-gh-blue" />
                <span>Comandos principais</span>
              </div>
              <span className="font-mono text-xs text-gh-muted">gh 2.90+ · Git 2.36+</span>
            </div>

            <div className="p-3.5 space-y-2">
              <div className="bg-gh-card border border-gh-border rounded-md p-3 font-mono text-xs space-y-1.5">
                <div className="text-gh-muted"># Instalação</div>
                <div className="text-gh-green">gh extension install github/gh-stack</div>
                <div className="pt-1.5 border-t border-gh-border text-gh-muted"># Fluxo diário</div>
                <div>
                  <span className="text-gh-blue">gh stack submit</span>{" "}
                  <span className="text-gh-muted"># envia e abre/atualiza PRs</span>
                </div>
                <div>
                  <span className="text-gh-blue">gh stack view</span>{" "}
                  <span className="text-gh-muted"># camadas e status</span>
                </div>
                <div>
                  <span className="text-gh-blue">gh stack sync</span>{" "}
                  <span className="text-gh-muted"># sincroniza com a base</span>
                </div>
                <div>
                  <span className="text-gh-blue">gh stack rebase</span>{" "}
                  <span className="text-gh-muted">+</span>{" "}
                  <span className="text-gh-purple">push</span>{" "}
                  <span className="text-gh-muted"># lineariza</span>
                </div>
              </div>
              <div className="text-xs text-gh-muted flex items-center gap-1.5">
                <CheckIcon size={12} className="text-gh-muted shrink-0" />
                <span>
                  Também:{" "}
                  <code className="font-mono text-gh-text">gh stack checkout</code> e{" "}
                  <code className="font-mono text-gh-text">gh stack modify</code>.
                </span>
              </div>
            </div>
          </div>

          <div className="gh-box overflow-hidden flex-1">
            <div className="gh-box-header flex items-center gap-2 text-sm font-semibold text-gh-yellow">
              <GitBranchIcon size={14} fill="currentColor" className="text-gh-yellow" />
              <span>Limitações atuais</span>
            </div>
            <ul className="p-3.5 space-y-2 text-sm text-gh-muted">
              {NATIVE_LIMITATIONS.map((item) => (
                <li key={item.label} className="leading-snug">
                  <strong className="text-gh-text">{item.label}:</strong> {item.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <aside className="notes">
        <p>
          O GitHub oferece suporte nativo a Stacked PRs (disponibilidade geral desde 6 de outubro de 2026, em todos os planos do github.com; no GitHub Enterprise Server ainda vai chegar), utilizável pela interface web,
          pela API ou pela extensão oficial <code>gh extension install github/gh-stack</code>{" "}
          (requer <code>gh</code> 2.90.0+ e Git 2.36+).
        </p>
        <p>
          Na interface, um ícone de stack no cabeçalho indica em qual camada você está, e o merge
          box exibe o mapa completo com status de cada PR para navegar entre camadas. Cada PR mostra
          somente o diff da própria camada.
        </p>
        <p>
          No merge, integrar uma camada mergeia junto todas as camadas abaixo numa operação atômica,
          com suporte a merge commit, squash e rebase. Os PRs acima continuam abertos e são
          rebaseados e reapontados automaticamente para a base da stack. Na merge queue, o grupo
          pode crescer até 50% acima do tamanho máximo configurado para manter a stack junta.
        </p>
        <p>
          Regras de revisão, status checks, CODEOWNERS e code scanning passam a ser avaliados contra
          a base da stack (em geral <code>main</code>), e workflows de <code>pull_request</code>{" "}
          mirando <code>main</code> rodam para todos os PRs. Rebases que não mudam o diff mantêm as
          aprovações mesmo com &ldquo;Dismiss stale pull request approvals&rdquo; ligado.
        </p>
        <p>
          Limitações importantes para citar: todos os PRs precisam estar no mesmo repositório (sem
          stacks entre forks); não há suporte no GitHub Desktop; o histórico precisa permanecer
          linear (corrigível via <code>gh stack rebase</code> + <code>gh stack push</code> ou pelo
          botão Rebase stack na web); regras de bypass só se aplicam ao PR da base; e o auto-merge
          em uma camada exige que todas as camadas abaixo atendam aos requisitos de merge.
        </p>
      </aside>
    </Slide>
  );
}
