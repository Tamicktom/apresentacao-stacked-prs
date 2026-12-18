//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import { AlertIcon, CheckIcon, InfoIcon } from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

export function SlideCascadeRebase() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="Sincronização"
        eyebrowColorClass="text-gh-yellow"
        title="Atualizando a base (rebase em cascata)"
        subtitle={
          <>
            Você já está no <strong className="text-gh-text">PR #3</strong> quando o revisor pede um
            ajuste no <strong className="text-gh-text">PR #1</strong>. Como propagar para cima?
          </>
        }
      />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-6 space-y-4">
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header text-gh-yellow font-semibold text-sm flex items-center gap-2">
              <AlertIcon size={15} className="shrink-0" />
              <span>Antes do Git 2.38</span>
            </div>
            <div className="p-4">
              <p className="text-sm text-gh-muted leading-snug mb-3">
                Novo commit em <span className="gh-branch-ref">feat/db</span> deixa{" "}
                <span className="gh-branch-ref">feat/api</span> e{" "}
                <span className="gh-branch-ref">feat/ui</span> no histórico antigo.
              </p>
              <div className="bg-gh-card border border-gh-border rounded-md p-3 font-mono text-xs text-gh-muted space-y-1">
                <div># Cada branch acima exigia rebase manual:</div>
                <div className="text-gh-text">git checkout feat/api &amp;&amp; git rebase feat/db</div>
                <div className="text-gh-text break-all">
                  git rebase --onto feat/api {"<hash-antigo>"} feat/ui
                </div>
              </div>
            </div>
          </div>

          <div className="gh-box overflow-hidden">
            <div className="gh-box-header text-gh-green font-semibold text-sm flex items-center gap-2">
              <CheckIcon size={15} className="shrink-0" />
              <span>
                Desde o Git 2.38 (<code className="font-mono">--update-refs</code>)
              </span>
            </div>
            <div className="p-4">
              <p className="text-sm text-gh-muted leading-snug mb-3">
                Um único rebase a partir do topo{" "}
                <strong className="text-gh-text">move todas as branches intermediárias junto</strong>.
              </p>
              <div className="bg-gh-card border border-gh-border rounded-md p-3 font-mono text-xs text-gh-muted space-y-1">
                <div># Ajuste pontual com autosquash:</div>
                <div className="text-gh-text">git commit --fixup {"<commit>"}</div>
                <div className="text-gh-text">git rebase -i --autosquash --update-refs main</div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-6 gh-box flex flex-col justify-between overflow-hidden">
          <div>
            <div className="gh-box-header text-sm font-semibold text-gh-text">
              Configuração e fluxo no dia a dia
            </div>
            <div className="p-4 space-y-4">
              <div>
                <span className="text-sm text-gh-muted">Configuração global (uma única vez):</span>
                <div className="mt-1.5 bg-gh-card border border-gh-border rounded-md p-3 font-mono text-sm">
                  <div className="text-gh-green font-semibold">
                    git config --global rebase.updateRefs true
                  </div>
                </div>
              </div>

              <div>
                <span className="text-sm text-gh-muted">Fluxo em dois comandos:</span>
                <div className="mt-1.5 bg-gh-card border border-gh-border rounded-md p-3.5 font-mono text-xs space-y-2.5">
                  <div>
                    <div className="text-gh-muted"># 1. Rebase a partir da branch do topo:</div>
                    <div className="text-gh-text mt-0.5">
                      <span className="text-gh-blue">git checkout</span> feat/ui
                    </div>
                    <div className="text-gh-text">
                      <span className="text-gh-blue">git rebase</span> --update-refs feat/db
                    </div>
                  </div>
                  <div className="pt-2 border-t border-gh-border">
                    <div className="text-gh-muted"># 2. Atualize todas as branches no GitHub:</div>
                    <div className="text-gh-text mt-0.5">
                      <span className="text-gh-purple">git push</span> --force-with-lease origin
                      feat/db feat/api feat/ui
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-4 py-3 bg-gh-blue/10 border-t border-gh-blue/30 text-sm text-gh-text flex items-center gap-2.5">
            <InfoIcon size={15} className="text-gh-blue shrink-0" />
            <span>No próximo slide, testamos esse rebase em cascata de forma visual.</span>
          </div>
        </div>
      </div>

      <aside className="notes">
        <p>
          Quando o revisor pede um ajuste no PR #1, você adiciona um commit (ou amend) em feat/db.
          Nesse momento, feat/api e feat/ui continuam apontando para o commit antigo de feat/db.
        </p>
        <p>
          Antes do Git 2.38, atualizar a pilha era trabalhoso: além de rebasear feat/api sobre
          feat/db, para feat/ui era preciso rodar git rebase --onto feat/api &lt;hash-antigo-de-feat/api&gt;
          feat/ui — lembrando o hash antigo de cada branch intermediária para evitar duplicação de
          commits quando houvesse conflito.
        </p>
        <p>
          Desde o Git 2.38, --update-refs (que pode ficar ligado globalmente com rebase.updateRefs
          true) detecta as branches intermediárias ao longo do histórico rebased e move todos os
          ponteiros de uma só vez a partir da branch do topo. Para ajustes pontuais em commits
          antigos, dá para combinar git commit --fixup com git rebase -i --autosquash --update-refs
          main.
        </p>
        <p>
          Por fim, como os hashes das branches acima mudam, o envio usa git push --force-with-lease,
          que protege contra sobrescrever commits remotos inesperados.
        </p>
      </aside>
    </Slide>
  );
}
