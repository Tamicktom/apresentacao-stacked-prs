//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import { BookIcon, CheckIcon, GitBranchIcon, OctocatIcon } from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

type ComparisonRow = {
  aspect: string;
  manual: string;
  native: string;
};

const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    aspect: "Retarget após merge",
    manual: "Só ao apagar a branch (ou editar manualmente).",
    native: "Automático para a base da stack.",
  },
  {
    aspect: "Restack pós-merge",
    manual: "Manual: rebase --onto + force-push em cascata.",
    native: "Automático em merge, squash e rebase.",
  },
  {
    aspect: "CI em bases feat/*",
    manual: "branches: [main] não dispara; exige ajustar o filtro.",
    native: "Workflows de main rodam em todos os PRs.",
  },
  {
    aspect: "Proteção de branch",
    manual: "Regras de main não protegem branches feat/*.",
    native: "Reviews, checks e CODEOWNERS contra a base.",
  },
  {
    aspect: "Aprovações no rebase",
    manual: "Force-push re-executa CI e pode derrubar aprovações.",
    native: "Rebase sem mudar o diff preserva aprovações.",
  },
  {
    aspect: "Merge de camadas",
    manual: "Um PR por vez (bottom-up), com restack entre eles.",
    native: "Merge atômico com camadas abaixo + merge queue.",
  },
];

export function SlideManualVsNative() {
  return (
    <Slide>
      <SlideHeader
        className="mb-4"
        eyebrow="Comparação • Manual vs. nativo"
        eyebrowColorClass="text-gh-purple"
        title="Stack manual vs. stack nativa no GitHub"
        subtitle="Os comandos de Git dos slides anteriores mostram o mecanismo por baixo; o suporte nativo elimina as pegadinhas operacionais."
      />

      <div className="gh-box overflow-hidden mb-3.5">
        <div className="grid grid-cols-12 bg-gh-card border-b border-gh-border text-sm font-semibold">
          <div className="col-span-3 px-4 py-2.5 text-gh-muted uppercase tracking-wider font-mono text-xs">
            Aspecto
          </div>
          <div className="col-span-5 px-4 py-2.5 border-l border-gh-border text-gh-yellow flex items-center gap-2">
            <GitBranchIcon size={14} fill="currentColor" className="text-gh-yellow shrink-0" />
            <span>Stack manual (Git + GitHub padrão)</span>
          </div>
          <div className="col-span-4 px-4 py-2.5 border-l border-gh-border text-gh-green flex items-center gap-2">
            <OctocatIcon size={14} fill="currentColor" className="text-gh-green shrink-0" />
            <span>Stack nativa (GitHub + gh stack)</span>
          </div>
        </div>

        <div className="divide-y divide-gh-border">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.aspect} className="grid grid-cols-12 text-sm leading-snug">
              <div className="col-span-3 px-4 py-2.5 font-semibold text-gh-text bg-gh-card/40">
                {row.aspect}
              </div>
              <div className="col-span-5 px-4 py-2.5 border-l border-gh-border text-gh-muted">
                {row.manual}
              </div>
              <div className="col-span-4 px-4 py-2.5 border-l border-gh-border text-gh-text flex items-start gap-2">
                <CheckIcon size={13} className="text-gh-green shrink-0 mt-1" />
                <span>{row.native}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="gh-box-subtle px-4 py-3 flex items-center gap-3">
        <BookIcon size={16} className="text-gh-blue shrink-0" />
        <p className="text-sm text-gh-muted leading-snug">
          <strong className="text-gh-text">O mecanismo por baixo ainda importa:</strong>{" "}
          <code className="font-mono text-xs text-gh-text">rebase --update-refs</code> e{" "}
          <code className="font-mono text-xs text-gh-text">--onto</code> continuam úteis fora
          do gh stack, em forks ou ao resolver conflitos locais.
        </p>
      </div>

      <aside className="notes">
        <p>
          Este slide conecta a primeira metade da apresentação ao recurso nativo. Tudo o que vimos
          com <code>git rebase --update-refs</code> e <code>git rebase --onto</code> é o mecanismo
          do Git por baixo dos panos — e o caminho quando não há ferramenta nativa disponível.
        </p>
        <p>
          Na prática manual, duas pegadinhas costumam surpreender times: (1) workflows com{" "}
          <code>on: pull_request: branches: [main]</code> simplesmente não executam em PRs cuja base
          é <code>feat/db</code>; o ajuste é remover o filtro de branches ou usar{" "}
          <code>branches: [&apos;**&apos;]</code>; (2) proteções de branch configuradas só para{" "}
          <code>main</code> não impedem alguém de mergear o PR #3 dentro da <code>feat/api</code>{" "}
          sem revisão.
        </p>
        <p>
          Além disso, cada force-push em cascata no modo manual dispara o CI novamente em toda a
          pilha e pode invalidar aprovações quando &ldquo;Dismiss stale pull request
          approvals&rdquo; está habilitado. A stack nativa do GitHub resolve essas seis frentes de
          uma vez, mantendo a utilidade do conhecimento de Git para depuração e ambientes sem o
          recurso nativo.
        </p>
      </aside>
    </Slide>
  );
}
