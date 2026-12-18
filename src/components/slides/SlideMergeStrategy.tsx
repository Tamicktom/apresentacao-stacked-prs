//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import { CodeIcon, GitBranchIcon, PrMergedIcon } from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

export function SlideMergeStrategy() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="Integração"
        eyebrowColorClass="text-gh-purple"
        title="Como mergear sem quebrar a stack"
        subtitle="Ordem bottom-up, retarget automático e o que cada método de merge do GitHub exige do restante da pilha."
        className="mb-4"
      />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-5 flex flex-col gap-4">
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gh-green flex items-center gap-2">
                <PrMergedIcon /> 1. Ordem bottom-up
              </h3>
              <span className="font-mono text-xs text-gh-muted">PR #1 → #2 → #3</span>
            </div>
            <div className="p-4 space-y-2 text-sm text-gh-muted leading-snug">
              <p>
                Integre sempre pela base em <span className="gh-branch-ref">main</span>.
              </p>
              <p>
                O GitHub <strong className="text-gh-text">não bloqueia</strong> fora de ordem:
                mergear o <code className="font-mono text-gh-text">PR #3</code> integra em{" "}
                <span className="gh-branch-ref">feat/api</span> e engorda o{" "}
                <code className="font-mono text-gh-text">PR #2</code>.
              </p>
            </div>
          </div>

          <div className="gh-box overflow-hidden flex-1 flex flex-col justify-between">
            <div>
              <div className="gh-box-header flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gh-blue flex items-center gap-2">
                  <GitBranchIcon className="text-gh-blue" fill="currentColor" /> 2. Retarget automático
                </h3>
                <span className="gh-pill bg-gh-blue/15 text-gh-blue border border-gh-blue/40 font-mono">
                  Auto-delete
                </span>
              </div>
              <div className="p-4 space-y-3">
                <p className="text-sm text-gh-muted leading-snug">
                  Ao mergear o <strong className="text-gh-text">PR #1</strong> e apagar{" "}
                  <span className="gh-branch-ref">feat/db</span>, o GitHub altera a base do{" "}
                  <strong className="text-gh-text">PR #2</strong> para{" "}
                  <span className="gh-branch-ref">main</span>.
                </p>
                <div className="bg-gh-card border border-gh-border rounded-md px-3 py-2 text-xs font-mono text-gh-muted">
                  Settings → General →{" "}
                  <span className="text-gh-green">☑ Automatically delete head branches</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-7 gh-box flex flex-col justify-between overflow-hidden">
          <div>
            <div className="gh-box-header flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gh-text flex items-center gap-2">
                <CodeIcon className="text-gh-purple" /> 3. Métodos de merge na stack manual
              </h3>
              <span className="font-mono text-xs text-gh-muted">Após merge do PR #1</span>
            </div>

            <div className="divide-y divide-gh-border">
              <div className="px-4 py-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <strong className="text-sm text-gh-text">Create a merge commit</strong>
                  <span className="gh-pill bg-gh-green/15 text-gh-green border border-gh-green/40 font-mono">
                    Sem restack
                  </span>
                </div>
                <p className="text-sm text-gh-muted leading-snug">
                  Preserva os SHAs originais na <span className="gh-branch-ref">main</span>. Após o
                  retarget, o PR #2 exibe apenas o próprio diff.
                </p>
              </div>

              <div className="px-4 py-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <strong className="text-sm text-gh-text">Rebase and merge</strong>
                  <span className="gh-pill bg-gh-blue/15 text-gh-blue border border-gh-blue/40 font-mono">
                    Rebase simples
                  </span>
                </div>
                <p className="text-sm text-gh-muted leading-snug mb-1.5">
                  Sempre gera <strong className="text-gh-text">novos SHAs</strong>. Exige rebase, mas o
                  Git descarta duplicados por <code className="font-mono text-xs text-gh-text">patch-id</code>.
                </p>
                <div className="bg-gh-card border border-gh-border rounded px-2.5 py-1.5 font-mono text-xs text-gh-blue">
                  git fetch origin &amp;&amp; git rebase --update-refs origin/main
                </div>
              </div>

              <div className="px-4 py-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <strong className="text-sm text-gh-text">Squash and merge</strong>
                  <span className="gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/50 font-mono">
                    Rebase --onto
                  </span>
                </div>
                <p className="text-sm text-gh-muted leading-snug mb-1.5">
                  Condensa o PR #1 em um único commit (<code className="font-mono text-xs text-gh-text">S1</code>).
                  Exige <code className="font-mono text-xs text-gh-text">--onto</code> para pular os commits antigos.
                </p>
                <div className="bg-gh-card border border-gh-border rounded px-2.5 py-1.5 font-mono text-xs text-gh-yellow">
                  git rebase --onto origin/main feat/db feat/ui
                </div>
              </div>
            </div>
          </div>

          <div className="px-4 py-2 bg-gh-card border-t border-gh-border font-mono text-xs text-gh-muted flex items-center justify-between gap-2">
            <span>Após rebase ou squash:</span>
            <span className="text-gh-purple">git push --force-with-lease origin feat/api feat/ui</span>
          </div>
        </div>
      </div>

      <div className="mt-4 gh-box-subtle px-4 py-2.5 flex items-center gap-2.5 text-sm text-gh-muted">
        <PrMergedIcon className="text-gh-purple shrink-0" />
        <span>
          <strong className="text-gh-text">Stacked PRs nativo do GitHub</strong>{" "}
          (<code className="font-mono text-xs text-gh-purple">gh stack</code>):
          retarget e rebase do restante da stack acontecem automaticamente nos três métodos.
        </span>
      </div>

      <aside className="notes">
        <p>
          Ordem bottom-up: no fluxo manual, sempre comece pelo PR #1, cuja base é a main. O GitHub não
          impede o merge do PR #3 antes do #2; se alguém clicar em merge no PR #3, o código entra em
          feat/api, nada vai para produção e o diff do PR #2 passa a incluir todas as linhas do PR #3.
        </p>
        <p>
          Retarget automático: o GitHub só muda a base do PR #2 de feat/db para main quando a branch
          feat/db é apagada após o merge do PR #1 — seja via opção "Automatically delete head branches"
          nas configurações do repositório ou clicando manualmente em "Delete branch".
        </p>
        <p>
          Diferença entre os três métodos de merge do GitHub na stack manual:
          1) Create a merge commit preserva os SHAs originais do PR #1 como ancestrais da main. Depois
          do retarget, o PR #2 já mostra apenas o próprio diff e não precisa de restack.
          2) Rebase and merge no GitHub SEMPRE cria novos commit SHAs porque atualiza os metadados de
          committer. Por isso o PR #2 ainda carrega os commits antigos do PR #1 e precisa de rebase. A
          vantagem frente ao squash é que localmente, a partir de feat/ui, um "git fetch origin &amp;&amp;
          git rebase --update-refs origin/main" costuma descartar os commits já integrados comparando o
          patch-id, seguido de "git push --force-with-lease origin feat/api feat/ui".
          3) Squash and merge junta todos os commits do PR #1 em um commit S1, cujo patch-id não bate
          com os originais quando o PR tem vários commits. Para evitar conflitos falsos, use "git rebase
          --onto origin/main feat/db feat/ui" (com rebase.updateRefs=true para mover feat/api junto) e
          depois "git push --force-with-lease origin feat/api feat/ui".
        </p>
        <p>
          Por fim, no suporte nativo a Stacked PRs do GitHub (gh stack), mergear qualquer
          PR integra todas as camadas abaixo atomicamente e o próprio GitHub faz o rebase e o retarget
          das camadas restantes para a base da stack, funcionando com merge commit, squash e rebase.
        </p>
      </aside>
    </Slide>
  );
}
